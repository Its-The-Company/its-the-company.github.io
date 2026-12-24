---
layout: "default"
title: "Install a library by its name"
section: "documents"
description: "Evan, #503, 4:31 PM ET on 12-24: &quot;Is there a way to support pip (or a functional version of it) in this app?&quot;"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/install-by-name.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 64 · Thu Dec 24</span><span><code>pywidget/docs/design/install-by-name.md</code></span></div><h1>Install a library by its name</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/ines.svg' | relative_url }}" alt="Ines" title="Ines"><span>By <a href="{{ '/cast/ines.html' | relative_url }}">Ines</a>, CEO</span></div><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Ines, 2026-12-24, T-12844. A plan: nothing here is built. The <span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">ruling</span> is ADR-006 section 16: Debug builds only, and no TestFlight build until the Investors answer a card. It builds on [online-pip-1-1.md](online-pip-1-1.html), whose hosts, <span title="A measured fact that holds a grade below a letter, however good the rest is.">caps</span> and tests hold.

## What the Investor asked

Evan, #503, 4:31 PM ET on 12-24: "Is there a way to support pip (or a functional version of it) in this app?"

Yes, for libraries written only in Python. Not for those with compiled parts, such as pandas or PyTorch.

## How it is today


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: How it is today, scrolls sideways" style="--tw:640px" markdown="1">

| What | Where |
| --- | --- |
| Settings > Packages takes a file only, and says "PyWidget never downloads packages" | `ios/App/Settings/PackagesView.swift:195` |
| A failed import says what is missing and opens Packages | `ios/App/Editor/TracebackCard.swift:88-185` |
| The installer checks files, versions and clashes, and adds all or nothing | `runtime/installer/_pywidget_install/`, through `ios/App/Runtime/_pywidget_runtime/user_packages.py` |
| Added libraries reach scripts run in the app, never the widget process | `ImportHint.Known.app`, `TracebackCard.swift` |

</div>


Paths here and below start at `pywidget/`, unless they start with `tools/`, `documents/`, `ops/` or `/tests/` (the repository's own tests folder).

## What a person sees


(dark)

1. **Start.** Settings > Packages > Install by name, or the Install button under a failed import. Opening the sheet sends nothing.
2. **The sheet.** One field: a name, or `name==1.2.3`. "Check the name. Libraries with similar names can be by someone else." "See it on PyPI" opens that library's page in the browser. Then: "Installing contacts pypi.org and files.pythonhosted.org. The Python Software Foundation's privacy notice applies."
3. **Progress.** "Looking up rich", then "Found 4 libraries, getting 2". Cancel stays on screen.
4. **Done.** "Added rich and 3 libraries it needs. Import it in any script run in the app."
5. **See and remove.** Each library is a row in Packages, with "Needed by rich" where that is so. A tap shows its files, read-only; a swipe removes it, as today. If another added library needs it, the question says which.


(dark)

Versions, and what needs what, are made up.

**When it fails,** the sheet says "Nothing was added" and why. "Add from Files instead" is always there:


<div class="tbl" role="region" tabindex="0" aria-label="Table 2: What a person sees, scrolls sideways" style="--tw:640px" markdown="1">

| Case | Words |
| --- | --- |
| Compiled parts | "polars needs compiled code, which PyWidget can't add." |
| Only source code on PyPI | "PyPI has {name} only as source code to build, and PyWidget can't build it." |
| No such name | "PyPI has no library called {name}. Check the spelling." |
| No version for our Python | "No version of {name} works with Python {python}." |
| Two needs that clash | "{a} and {b} need different versions of {name}." |
| A library already added, at a version that doesn't fit | "{name} needs {requirement}, but {have} is already added. Remove {have} first, then try again." (for a built-in one: "but PyWidget has {have} built in.") |
| Too much | "{name} needs too many libraries to add on the phone." (or "is too big") |
| Offline, or no proper answer | "PyPI didn't answer. Try again later." |
| Damaged file | "{file} isn't the file PyPI lists, so it wasn't used." |

</div>


**VoiceOver** reads the field, the name warning, then Install; progress is announced, and focus moves to the result. **Largest text:** the sheet scrolls and buttons grow. **Reduce Motion:** progress is words only.

## Decisions


<div class="tbl" role="region" tabindex="0" aria-label="Table 3: Decisions, scrolls sideways" style="--tw:930px" markdown="1">

| Decision | Why | Turned down |
| --- | --- | --- |
| The Install button opens the sheet | A script can raise an error with any name in it | Installing straight from the error |
| One Install tap covers everything needed | The parts are known only as files arrive | Asking again for each |
| Needs are read from each downloaded file | One lookup and one file per library, inside the cap of 25 and 25 | Separate metadata files: more requests |
| Newest full release that fits all needs and our Python. If a later need rules it out, choose again with all needs together; if nothing fits, stop | Same result each time, and short to test | pip's full search |
| A built-in or added library is used if its version fits; if not, stop and say so | Never change a library behind the person's back | Quiet upgrades |
| At most 60 MB received a press: files, PyPI's replies and failed tries all count | Protects a phone's data. A first guess | No limit; counting files only |
| The sheet's Swift code keeps the planner's state in memory, as one piece of JSON: each reply carries it, the next call hands it back. It goes when the sheet closes | The bridge forgets the installer's modules after each call, so Python can't keep it. Nothing on disk means nothing to clean up after a cancel | A state file |
| Import names that differ from project names come from a short table (`dotenv` is `python-dotenv`); otherwise the import name is filled in | ADR-006 16.5, condition 4 | Asking PyPI to guess |
| No button for names in `native-names.tsv`, or in a run on the widget side | It couldn't help | A button that always fails |

</div>


**Refused always:** compiled code, building from source, any host but those two, a file whose sha256 differs, withdrawn versions, and for now `name[extra]`.

**In a widget.** A widget that imports an added library runs in the app instead of the widget process, and shows what the app last drew. The Builder says so already.

**In another person's project.** ADR-006 section 15 (b): a library imported there has that project's lesser reach, not the person's own. Today the app goes further: it shows another person's project and never runs it, so no added library runs inside one, and no failed import can offer Install. After Make It Mine the project is the person's own, and an added library has its full reach. If a later version runs such projects with less reach, the limit covers added libraries too.

**Privacy text.** The line in the sheet is all that Debug builds need. The public texts change only on the yes to the card about the public version (ADR-006 16.7). "PyWidget never downloads packages" goes now, in the app and in the installer's messages: the new words must be true in both kinds of build.

## What is stored

Nothing in a design file or project. Libraries sit in today's packages folder, so an older app lists and removes them.

## Steps to build

After T-12842 (numpy and Pillow), whose versions the planner must see. T-12842 itself waits for the Investors' answer on #646. With any answer but a yes to numpy and Pillow as published (A), these steps start without them. They merge in this order, one at a time.

**Steps 1 to 6 reach Debug builds only.** #646 says letting people install libraries by name would be a new question. So step 6's result goes to the Investors on a card, and until they say yes no TestFlight build carries the feature: `tools/upload.sh` refuses it on every path.

The feature's words never go into `Localizable.xcstrings` or `messages.py`: both ship in every build. The sheet's words sit in a file of their own, the failures' words in `online.py`.


<div class="tbl" role="region" tabindex="0" aria-label="Table 4: Steps to build, scrolls sideways" data-n="1" style="--tw:680px" markdown="1">

| # | Step | Files |
| --- | --- | --- |
| 1 | **Switch and proof** (ADR-006 16.6). `PYWIDGET_INSTALL_BY_NAME` for Debug only; the mark; the words and the name table, copied only then. Every upload refuses them, and an app whose executable holds `files.pythonhosted.org` (not bare `pypi.org`: help for Install from file may name it) | `ios/project.yml`, `ios/Shared/InstallByName.swift` (new, the mark), `packages/install-by-name-words.json` (new), `packages/import-names.tsv` (new), `ios/scripts/check_install_by_name.py` (new, after `check_tester_pro.py`), `tests/app_sources/test_install_by_name_flag.py` (new), `tools/upload.sh`, `/tests/upload_test.sh`, `documents/app/build-switches.md`, `documents/app/build_switches_svg.py` |
| 2 | **Planner.** Pure Python with no network: it says "look up", "get this file", "install" or "stop". `online.py` joins step 1's copy and its check, and holds the new requests. `user_packages.py` ships in every build, so it gains two neutral things only: a request it doesn't know goes to a module that step 1's copy adds (without one, today's refusal), and the list says what each library needs, for "Needed by rich". The check reads `user_packages.py` and fails if a new request is in it. Neutral words for "never downloads" | `runtime/installer/_pywidget_install/online.py` (new), `messages.py` there, `ios/App/Runtime/_pywidget_runtime/user_packages.py`, `ios/project.yml`, `ios/scripts/check_install_by_name.py`, `tools/upload.sh`, `/tests/upload_test.sh`, `tests/installer/test_online.py` (new), `tests/installer/{test_messages,test_resolver,test_isolation}.py`, `tests/bridge/test_user_packages.py` |
| 3 | **Fetcher.** The only network code: two hosts, one request at a time, its own count of requests and bytes. The planner's new requests and its state cross the bridge, under the switch | `ios/App/Settings/PackageFetcher.swift` (new), `ios/Shared/Bridge/PyBridge.swift`, `ios/Tests/PackageFetcherTests.swift` (new) |
| 4 | **Sheet and Packages page.** Neutral words for "never downloads" | `ios/App/Settings/InstallByNameSheet.swift` (new), `ios/App/Settings/PackagesView.swift`, `ios/Localization/Localizable.xcstrings`, `ios/UITests/PackagesFilesUITests.swift` |
| 5 | **Button on a failed import** | `ios/App/Editor/TracebackCard.swift`, `ios/Shared/RunLog/TracebackFold.swift`, `ios/App/WidgetActivityView.swift`, `ios/App/Projects/AppShell.swift`, `ios/Tests/ImportHintTests.swift`, `ios/Tests/OutsideProjectRunPathsTests.swift`, `ios/UITests/ImportHintUITests.swift` |
| 6 | **Seen pass and pages.** A real install in a Debug build, Flask first. Pernille records whether Flask installs and, if not, why (open question 2). Waits for open question 1. Then I write the card with the result | `documents/app/import-errors.md`, `documents/app/import_errors_svg.py`, `documents/app/packages-included.md`, `docs/how-it-works/python-run.md` |
| 7 | **Internal test builds, only after the card's yes.** `--internal --upload` sets the switch, `upload.sh` accepts the feature on that path alone and refuses an internal archive without it, and the test notes name it | `tools/upload.sh`, `/tests/upload_test.sh`, `ios/scripts/check_install_by_name.py`, `documents/app/build-switches.md`, `documents/app/build_switches_svg.py`, `ops/testflight-internal.tsv` |

</div>


## Test plan

From online-pip-1-1.md: H1 to H12, S1 to S8, R1, R3 and R4, in the same places. H14, the privacy line word for word, goes to `test_install_by_name_flag.py` and reads the sheet's own words file, since the line may not be among the app's strings. R1 no longer looks for bare `pypi.org`, for step 1's reason. H13 is met by the button, not by each sentence. R2 (no such code on `main`) gives way to the first case here.


<div class="tbl" role="region" tabindex="0" aria-label="Table 5: Test plan, scrolls sideways" style="--tw:640px" markdown="1">

| Case | Where |
| --- | --- |
| **The likeliest mistake: the feature leaks.** Any archive for TestFlight or the App Store with the mark, `online.py`, the words, the name table or `files.pythonhosted.org` in its executable is refused, `--internal --upload` included until step 7 | `/tests/upload_test.sh`, `test_install_by_name_flag.py` |
| `user_packages.py` holds none of the new requests; without the copied module they get today's refusal | `test_install_by_name_flag.py`, `test_user_packages.py` |
| No sheet or failure words in `Localizable.xcstrings` or `messages.py` | `test_install_by_name_flag.py` |
| Opening the sheet, or typing, makes no request; every failure shows "Add from Files instead" | `PackagesFilesUITests` |
| A library with two needs installs from saved replies; a clash, a cancel and a cap each leave the folder as it was | `test_online.py` |
| A later need forces an earlier pick to change | `test_online.py` |
| numpy built in satisfies a need for numpy; a version that doesn't fit stops | `test_online.py` |
| A library already added at a version that doesn't fit stops with its own words, and stays as it was | `test_online.py` |
| Another person's project that imports an added library is refused before any of it runs | `OutsideProjectRunPathsTests` |
| PyPI's replies and failed tries count in the 60 MB | `PackageFetcherTests` |
| A page instead of JSON gives "PyPI didn't answer", with no second route | `test_online.py`, `PackageFetcherTests` |
| An error naming `../x` or a web address gets no Install button | `ImportHintTests` |

</div>


No automated test contacts PyPI, and test libraries are tiny ones we write ourselves.

## Open questions

1. **Who does the first real install?** The Investors' answers on #77 and #79 let a session run only pinned packages, in the package sandbox. A library fetched by name is neither. A yes on #646 doesn't change that: the card names its libraries, and says letting people install by name would be a new question. So no session installs a real one unless the Investors allow it. My recommendation: a person does, with a Debug build put on a phone from Xcode, from a short list of names. The result goes on step 6's card.
2. **Flask.** We told Evan it would work. It needs MarkupSafe, which I believe PyPI offers only with compiled parts, so the sheet would refuse Flask. I could not check: PyPI met our reader with a bot check, and we stopped. Until step 6 shows otherwise, the claim is unproven. Flask goes first on that list, and Pernille owns the check. If it is refused, step 6's card asks whether to build MarkupSafe's pure-Python form into the app (it isn't on #646).
3. **For the Investors** (ADR-006 16.7). On step 6's card: may internal test builds have it? Before the first App Store submission: is it in the first public version, and does an installed library run with the full reach of the person's script? The last two don't hold up steps 1 to 6.
{% endraw %}

</div>
