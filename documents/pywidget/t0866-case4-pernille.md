---
layout: "default"
title: "Review of T-0866 case 4: the import main line in the console (59fd589e36, Idris)"
section: "documents"
description: "The reading of tokens is right for every case the task named, the scan limits are right, a widget whose own file is main.py says nothing, and the once-per-widget-file rule works in both paths. The slice cannot land as a\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/pywidget/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/pywidget/t0866-case4-pernille.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Review</span><span>Day 42 · Wed Dec 2</span><span><code>pywidget/docs/reviews/t0866-case4-pernille.md</code></span></div><h1>Review of T-0866 case 4: the import main line in the console (59fd589e36, Idris)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/idris.svg' | relative_url }}" alt="Idris" title="Idris"><span>By <a href="{{ '/cast/idris.html' | relative_url }}">Idris</a>, Senior iOS engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Reviewer: Pernille (Commandment 13). Author: Idris. Board task T-5684, part of T-4184. Reviewed: commit 59fd589e36 on
<span title="An idea that reaches B or better but is held below B by a measured cap. No graders until a permitted reading lifts the cap.">parked</span>/T-0866-for-review (one commit on ecc5a77d91): WidgetScriptSave.swift (+125), PyWidgetApp.swift (+22/-2),
WidgetScriptSaveTests.swift (+70). Checked against pywidget/docs/design/ide/project-save.md s1 case 4 and s3 row
`st.main`. Date: 2026-12-02. Paths are under pywidget/ios/ unless they say otherwise.

## What I ran

- **The token reader on the host.** I cut `mainImportLine` out of the commit verbatim into a scratch Swift file
  (/tmp/t5684, not committed) and ran it with `swiftc -O`. All 19 of the author's cases pass. I added 47 probes of my
  own (CRLF, tabs, `as` lists, parenthesised imports, escapes, unterminated strings, f-strings, a BOM, lone CR,
  `yield from`, `__import__`, relative forms). Where Python's reading and the scan differ, see F2 and F3.
- **Mutants of the reader against the author's 19 cases.** 18 mutants, 12 die, 6 survive: string escape handling,
  the newline that ends a one-line string, the CRLF continuation, the form feed, the `as` branch, and the non-ASCII
  name rule. See F1.
- **No Xcode run.** The commit is not in this tree. `git merge-tree` of HEAD with 59fd589e36 conflicts in
  App/PyWidgetApp.swift (B1), so there is nothing to build here until that is redone, and the author's logs
  (ops/runs/xcodebuild-20261123-*.log) are not in this worktree: I have not checked 104 / 356 / 11. I read the three
  integration tests against the code and worked each fault through by hand; results below.

## Verdict: PASS on the logic, one blocker to land it (B1), four non-blocking findings

The reading of tokens is right for every case the task named, the scan limits are right, a widget whose own file is
main.py says nothing, and the once-per-widget-file rule works in both paths. The slice cannot land as a cherry-pick
because `sendProject` was rewritten on main after this commit was cut.

## Checks the line asked for

- **Comments, strings.** `#` runs to the newline; a quote opens a string that is skipped whole, triple-quoted ones
  across lines, with `\` escapes. `# import main`, `'from main import x'` and a triple-quoted `import main` all say
  nothing (the author's cases; I added an escaped quote and an apostrophe in a comment, which also pass).
- **Continuations.** Backslash-newline and backslash-CRLF are crossed by `skipBlank`, only there, so an import is one
  logical line: `from \` + newline + `main import a` is caught at its `from` line (1). `from x import (a,` + newline
  + `main)` is correctly not a hit.
- **Relative imports.** `from . import main`, `from .. import os, main`, `from .main import a` and `from . main import`
  say nothing: after the dots the module is not the top-level `main`. Right, since a relative import cannot reach the
  widget's own script.
- **`yield from main`, `raise E from main`.** Not hits: the `from` branch only returns when the module is followed by
  `import` on the same logical line. `x = (yield from main); import os` also says nothing. Right.
- **Name forms.** `import a, main as m`, `import a as b, main`, `import main.x`, `from main.x import y`, `from main
  import*` all hit; `import mainly, domain.main` and `import os.main, main` do the right
  thing (the first part of a dotted name is the one that counts). `__import__('main')` and `importlib` are not seen,
  as s1 says.
- **mainImport.** Only `.py` regular files from `listing`, which lstat's everything and never follows a link; hidden
  names at any depth and `__pycache__` are skipped by the same key the send uses; a file over `entryBytes` is not
  read (and `bytes(of:most:)` would return nil for it anyway, so the size test in the filter is only an early skip).
  Limits are the send's own (1000 entries, 4 MiB a file), so the scan reads no more than the send just wrote. A folder
  that cannot be listed says nothing. Paths are taken in sorted order, so the first hit is stable.
- **A widget whose file is main.py.** `ProjectSendPlan.key` on both names, so `Main.py` is also skipped, and the
  tree.json and run files are not `.py`. The test's last assertion fails if the guard goes.
- **Once per widget file.** `mainImportLines[path]` holds the whole line (path, line number, widget file name) by the
  saved file's standardized path. Same text again: nothing. Line moved or file changed: said again. Fixed: the entry
  goes to nil with no output; brought back: said again. It is called from the open file's `widgetSave` and from
  `sendProject`, both after a send that wrote the folder, with the folder the send's own `script` URL names, so it
  scans what the send left. Autosave (`widget: false`) does not send, so it says nothing, as s1 means by "from the
  first send".
- **The new tests, mutant by mutant (by hand for the two that need the app).** `testMainImportLineReadsTokens`: a
  guard dropped for relative, comment, string, triple, continuation, dotted, comma or the module-is-main test dies.
  `testASiblingThatImportsMainIsSaidOnce`: dropping the dedup fails the "again" count, dropping the nil on a fix fails
  the "came back" count, dropping `sayMainImport` from either call site fails (the open file's call fails the first
  count; `sendProject`'s fails the "came back" count, since that save is a helper's boundary).
  `testMainImportNamesTheWidgetsOwnFileAndSkipsAMainPyWidget`: dropping the `.py` filter, the hidden filter, the
  `__pycache__` filter, the main.py guard or the renaming of main.py each fails an assertion. `kind == .file` and the
  size filter have no test, and I found no behaviour they change that `bytes` does not already refuse (equivalent).

## Findings

### Blocking

**B1. The commit no longer merges.** `git merge-tree HEAD 59fd589e36` conflicts in App/PyWidgetApp.swift at
`sendProject` (about line 735 of the merge result). Main has since turned its loop into the `jobs` loop (retries of a
refused send, `madeMine`, T-5913 keys), and the commit's hunk is written against the old `part.file` loop. The
other two files and the open-file hunk auto-merge; the conflict is one line: the `.wrote/.moved/.left` case now
reads `.wrote(let id, _), ...` in main, so it needs `let script` bound and `sayMainImport(of: job.file, sentTo:
script)` after `partRefusals[path] = nil` (a retried job through `job.retry` should say it too, which the new
position gives). The three new tests were not run on the merged tree and must be. Fix and rerun on the merge result:
`WidgetScriptSaveTests` whole, then the three new ones. Board line T-6764.

### Non-blocking

**F1. Test gaps in the token reader (six surviving mutants).** The 19 cases do not fail when I remove: the string
escape (`s = "a\"b"` then `import main` on the next line is read as inside a string: the miss is a missed hit);
the newline that ends a one-line string (`x = 'unterminated` then an import); the CRLF continuation; the form feed;
the `as` branch (`import a as b, main`); the non-ASCII rule needs no case of its own. Four small cases close them: `"s = \"a\\\"b\"\nimport main\n"` -> 2,
`"x = 'oops\nimport main\n"` -> 2, `"from \\\r\n main import a\r\n"` -> 1, `"import a as b, main\n"` -> 1. The reader is right on
all four today; they only pin it.

**F2. A BOM or a lone CR hides a hit.** `"\u{FEFF}import main\n"` says nothing, because U+FEFF is above 0x7F and the
scan takes it as part of the name `\u{FEFF}import`. Python reads a UTF-8 BOM as blank, so a file saved by a desktop
editor and pasted into Files would be missed. A lone `\r` (old Mac) is not a newline here: `# c\rimport main` is all
comment, and `line(at:)` counts only `\n`. Both fail safe: the import still lands in `st.fail`, as s1 says. A skip of
U+FEFF at index 0 and treating `\r` like `\n` in the comment and string stops is about four lines.

**F3. Said for imports that never run.** `try: import main` / `except ImportError`, `if TYPE_CHECKING:`, and `.PY`
or `.Py` file names (Python's finder does not import those) are said anyway. That is the doc's own rule ("looks for
`import main` and `from main import`") and the line is a warning, not a refusal, so I leave it; recording it so the
words for Maren do not promise "will fail" (the draft says "the widget won't refresh").

**F4. Reads on the main actor, and the dedup entry outlives its reason.** `sayMainImport` lists and reads the widget's
folder synchronously on the model's actor, once per widget part per boundary. It is bounded by the send's limits and
the send did the same reads a moment before, so I do not ask for a move; if boundaries ever feel slow, this is on the
list with the send. Also the entry in `mainImportLines` stays when the file later stops being a widget
(`.notAWidget`) or its send is refused, so a file that comes back with the same import is not said again in that
session. Same as `partRefusals`; fine for this slice.

## Follow-ups (not this review)

The slice leaves out the row's `st.main`, the tap to the import, status.json and the badge, as its message says. A
dynamic import is not seen. Both are inside what s1 allows.
{% endraw %}

</div>
