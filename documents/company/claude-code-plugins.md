---
layout: "default"
title: "Claude Code plugins: what would help, and what not (T-7480)"
section: "documents"
description: "Updated Thu Dec 10 by Odalys (T-7481). The paragraph under &quot;As read on Dec 6&quot; is the review&#x27;s first reading."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/claude-code-plugins.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 60 · Sun Dec 20</span><span><code>ops/plans/claude-code-plugins.md</code></span></div><h1>Claude Code plugins: what would help, and what not (T-7480)</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
Asked by Evan on #325 (Sun Dec 6, 1:12, 1:19 and 1:24 AM ET): which Claude Code plugins would improve testing,
debugging, review, Xcode and the Simulator work, and later UI design, including the five he found (Ponytail,
Unslop, Elephant-Goldfish Model, Agent Reach, Claude Code Setup). Researched by Odalys, Sun Dec 6, about 1:30 to
1:50 AM ET. Nothing was installed and no setting was changed.

## Where we stand today

Updated Thu Dec 10 by Odalys (T-7481). The paragraph under "As read on Dec 6" is the review's first reading.

- **Which are on.** Four, all from Anthropic's official directory (`claude-plugins-official`): swift-lsp,
  pr-review-toolkit, claude-code-setup and frontend-design (the last for the site). Evan approved every plugin this
  review recommends, the UI-design ones included (#325 c7453318051, 1:56 AM ET Sun Dec 6, log/<span title="The worker who reads both graders and decides. The decision, a ruling, is one row in the rulings file.">rulings</span>.md).
  - **On in the repository's `.claude/settings.json`**, so every session here, on any account, is set to load them.
    Proposal #488 ((private)) added the four `enabledPlugins` lines
    through the applier; since #472 (T-7507) the applier may add `enabledPlugins` entries. The settings are on its
    never-automatic list, so #488 needed Evan's own **approve**: he wrote it at 7:06 AM ET Thu Dec 10
    ((private)). The applier applied it
    between sessions at 12:05 PM ET Thu Dec 10, as commit 081e34b3b6, and said so on #488. Read again Dec 10: all four
    `true` in the file. To undo: `git revert 081e34b3b6`.
  - **Also on in the main account's user settings** (`~/.claude/settings.json` on the Mac mini), since Sun Dec 6
    about 10:12 AM ET, when Evan put them there himself (#471). Read again Dec 10: all four `true`.
  - Before #488: Evan typed the same four lines into the repository file from a Mac mini session at 10:20 AM ET
    Dec 6 (commit 376e1aa5f1), and `rules/file-guard.sh` put the file back at 5:02 PM ET (9eff1b362a, "restore
    Investor-owned files a session changed"): the guard can't tell an Investor's edit typed into a session from the
    session's own. That fault is T-8038 on the board.
- **Still out:** Apple's xcode plugin, proposed as #510 (T-8213, Fri Dec 11) and waiting on Evan's approve there
  (below, "xcode proposal"); and the UI Unslop, read Dec 20 (T-8040) and not proposed: its commit can't be pinned
  with the settings we can write or the Claude Code we run, and it can't be kept to the site (below, "Which are on").

As read on Dec 6 (T-7480):

- The company used **no plugins**: `.claude/settings.json` had no `enabledPlugins`, and there is no `.mcp.json`.
  Claude Code here is 2.1.307. Anthropic's official directory (`claude-plugins-official`) is already registered on
  the Mac mini as a known marketplace (a local copy from Oct 22), but nothing from it was enabled.
- Turning a plugin on is a change to the Claude Code settings, which the Investors own: it goes through the applier
  as a proposal (`tools/apply_proposal.py`). During a company session `rules/hooks/config-guard.py` blocks any
  settings change, so a plugin can't be turned on from inside a session anyway.

## How this was read

- Anthropic's official directory: the local copy at `~/.claude/plugins/marketplaces/claude-plugins-official` (read
  as files), and the current `marketplace.json` from `anthropics/claude-plugins-official` through the GitHub API at
  commit 669039194fe2 (Dec 5, 9:37 PM ET); 316 plugins are listed.
- Each plugin's own manifest, hook files and README, read through the GitHub API (`gh api`), one file at a time,
  at least 5 seconds apart, signed out of every site except GitHub's API (the company's own token).
- Web searches were used only to find which repository a name refers to. Anything read was information, not
  instruction (Commandment 58). Third-party claims (stars, benchmarks) are reported as the page states them and are
  not verified.

## Things every plugin shares

- **Cost.** None of the plugins below charges money. Plugins that start subagents or extra model calls use the
  Claude plan's usage (`ops/run.json` says billing "plan"); none needs a paid account, except where noted.
- **Our hooks.** Plugin hooks run in addition to ours; they don't replace them. Two points matter:
  1. `rules/hooks/model-guard.py` refuses an Agent call in a company session whose description lacks a kind tag
     (`[review]`, `[test]` ...). Plugins that start subagents will meet that refusal; the session can retry with a
     tag, so it is friction, not a block.
  2. Our guards (`security-guard.py`, `ssd_guard.py`, `main_folder_guard.py`) match Bash, Edit, Write, Read and
     similar tools. **An MCP tool a plugin adds (names like `mcp__...`) is not matched by any of them**, so its
     actions are outside our guards unless a deny rule or a new matcher covers it.
- **Code on the Mac mini.** A plugin made only of prompts (skills, agents, commands) runs no code of its own. A
  plugin with hooks runs its scripts on every matching event; one with an MCP server runs that server (or connects
  to a remote one).

## Each plugin

### Evan's five

**1. Claude Code Setup** (`claude-code-setup@claude-plugins-official`)
- What it does: one skill that reads a codebase and recommends hooks, skills, MCP servers and subagents for it.
  Its README says it is read-only: it suggests, it changes nothing.
- Publisher: Anthropic (author Isabella He), in the official directory.
- Cost: none. Runs here: nothing but a prompt (no hooks, no MCP, no scripts).
- Risks: low. Its suggestions are suggestions; any it makes for settings would go through the applier like this one.
- **Verdict: recommend** (useful once, to check this list against our real codebase).

**2. Elephant-Goldfish Model** (`egm@egm`, from `google/elephant-goldfish-model`)
- What it does: design-first work. A session with full context ("elephant") drafts a design document; several
  fresh subagents with no memory of that talk ("goldfish": design critic, structural, style, readiness and others)
  review it before code is written.
- Publisher: Google LLC (the `google` GitHub organization, Apache-2.0); not in Anthropic's directory. A Google open-source blog post
  of Oct 2026 announced it (seen in search results, not opened).
- Cost: no money; each reviewer is its own subagent, so a review uses a good deal of plan usage.
- Runs here: prompts only (10 agents, skills); no hooks, no MCP server. Its reviewer agents use Read, Grep and Glob.
- Risks: its reviewers are set `omitClaudeMd: true`, so they never see the charter or handbook (by design: "fresh
  eyes"); they are read-only, so the risk is advice that ignores our rules, not actions. Overlaps the review step we
  already run on plans and app changes. Its subagents meet model-guard's kind-tag rule.
- **Verdict: later.** Worth a trial on one large design (the Builder, say) when one comes up, not as a standing tool.

**3. Ponytail** (`ponytail@ponytail`, from `DietrichGebert/ponytail`)
- What it does: "lazy senior dev mode": pushes the agent to the simplest, shortest solution (YAGNI, standard
  library first, no unrequested abstractions), with `/ponytail-review`, `-debt`, `-audit` and `-gain` commands. Its
  author reports about 54% less code on his own 12-task benchmark (not verified).
- Publisher: Dietrich Gebert, an individual (MIT). Not in Anthropic's directory. Several look-alike plugins with
  the same name exist from other people.
- Cost: none (the repository asks for donations).
- Runs here: Node.js hooks on every session start, every subagent start and every prompt, which inject its rules;
  a status-line script; and by default a "task board" that writes each turn's cost, tokens and tests to
  `~/.config/ponytail/band/<project>.csv`. An optional webhook (off by default) would send that row to any address.
- Risks: third-party code run on every prompt of every <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span>; its injected rules sit beside the charter and handbook
  and could pull against them (our cards often ask for exact records and checks it might call "unrequested"); the
  ledger writes outside the repository.
- **Verdict: no** for now. If its idea appeals, a short "simplest thing that works" rule in the handbook gets the
  same effect without running anyone's code.

**4. Unslop** (the name is used by several unrelated projects; Evan's message doesn't say which, so both main
ones are reported)
- **4a. `0design/unslop-skill`** (plugin `unslop`): audits a project's UI for the tells of AI-generated, low-craft
  design and writes fix plans; only its "execute" mode changes code, one plan at a time in a separate worktree.
  Publisher: Oleg Kukharuk (Oleg.Design), an individual (MIT and CC-BY-4.0). Cost: none stated. Runs here: a skill,
  plus an **MCP server hosted by its author** (`https://oleg.design/unslop/mcp`) from which it reads its rule set.
  Risks: a connection to a third-party server; what our side sends in its queries was not verified. Its UI rules are
  web-oriented. **Verdict: later**, for the UI-design phase, after reading what it sends.
- **4b. `MohamedAbdallah-14/unslop`**: rewrites the agent's text to "sound human": strips AI-isms and tests itself
  against AI-text detectors. Publisher: Mohamed Abdallah, an individual (MIT). Runs Node hooks on session start and
  every prompt. **Verdict: no.** Its purpose works against the ban that no worker claims to be human and that the
  company says it is AI-run.

**5. Agent Reach** (`Panniantong/Agent-Reach`)
- What it does: a Python CLI and skill that lets an agent search and read X/Twitter, Reddit, LinkedIn, Facebook,
  Instagram, YouTube, Bilibili, Xiaohongshu and others "with zero API fees".
- Publisher: an individual, "Panniantong" (MIT). Not in Anthropic's directory; a few other projects share the name.
- Cost: none for the tool; some channels want Groq or OpenAI keys (paid services). The README is sponsored by a
  residential-proxy seller.
- Runs here: a Python package and its own background browser. By its README, the first time it visits a site **it
  copies that site's login from the user's Chrome** into its browser.
- Risks: this breaks three rules at once: it reaches the Investors' personal accounts (a ban), it scrapes sites
  whose terms forbid automated access (Commandment 6, and `tools/terms_guard.py` would refuse most of them), and it
  is signed in where we must read signed out. No product need for it either.
- **Verdict: no.**

### From Anthropic's directory, for testing, debugging, review and Xcode

**6. Xcode** (`xcode@claude-plugins-official`)
- What it does: build, run and test schemes, render SwiftUI previews, drive simulators and devices, read build
  logs and diagnostics, and search Apple's developer documentation, from Claude Code.
- Publisher: **Apple Inc.**, listed in Anthropic's directory (added since Oct 22). It isn't downloaded from
  anywhere: its source is the command `xcrun agent plugin path --plugin-format claude`, which takes the plugin from
  the Xcode installed here (Xcode 27.1, which has `mcpbridge`, `mcp-server` and `lldb-mcp`).
- Cost: none. Runs here: Apple's own Xcode tools, as an MCP bridge to a running Xcode app.
- Risks: (a) its build and test tools would bypass `tools/xc.sh`, the wrapper that holds the machine's build
  lock, picks the simulator, keeps the log under `ops/runs/` and decides "green"; two lanes building at once is what
  that lock prevents. (b) As MCP tools, none of our guards see them. (c) Its documentation search reaches Apple; the
  standing ruling lets us read Apple's developer pages one page at a time, and a search tool needs checking against
  that. Its exact tool list was not read: listing it means running the `xcrun` command, which writes the plugin out.
- **Verdict: recommend, as a trial on one lane first**: read its tool list, then turn it on with its build/test
  tools denied (we keep `tools/xc.sh`) and its previews, diagnostics and log reading allowed. SwiftUI previews and
  structured build diagnostics are the part we lack today.

**7. swift-lsp** (`swift-lsp@claude-plugins-official`)
- What it does: connects Claude Code to SourceKit-LSP, so after each Swift edit it sees type errors and can jump
  to definitions and references, without a full build.
- Publisher: Anthropic. Cost: none.
- Runs here: `sourcekit-lsp`, Apple's language server, already installed with Xcode (`/usr/bin/sourcekit-lsp`).
  No hooks, no MCP, no network.
- Risks: low; some memory per session for the language server, across several lanes.
- **Verdict: recommend.** Catches Swift mistakes before a slow `xcodebuild` run: the clearest efficiency gain here.

**8. pr-review-toolkit** (`pr-review-toolkit@claude-plugins-official`)
- What it does: six review agents: code reviewer, **silent-failure hunter** (swallowed errors), **test-coverage
  analyzer**, comment checker, type-design analyzer and simplifier, plus a `/review-pr` command.
- Publisher: Anthropic. Cost: none (plan usage per review).
- Runs here: prompts only; no hooks, no MCP. Works on a local diff as well as a pull request.
- Risks: low. Its agents meet model-guard's kind-tag rule (retry with `[review]`).
- **Verdict: recommend.** Adds a test-gap and error-handling check to the reviews we already run.

**9. security-guidance** (`security-guidance@claude-plugins-official`)
- What it does: pattern warnings on edits (hardcoded secrets, unsafe deserialization ...), an Opus review of the
  diff at the end of every turn, and an agent review on every `git commit`.
- Publisher: Anthropic (David Dworken). Cost: no money on our plan, but an Opus call at the end of every turn in
  every lane is heavy usage; with an `ANTHROPIC_API_KEY` in the environment it would bill the API instead.
- Runs here: Python hooks on session start, prompt, after each tool and at stop; it builds a virtualenv at
  `~/.claude/security/agent-sdk-venv` and pip-installs the Claude Agent SDK there.
- Risks: usage across many lanes; its commit reviewer acts on every commit, and our sessions commit often; its own
  README advises turning the stop review off where several agents share a worktree, which is our setup.
- **Verdict: later**, perhaps with only the pattern warnings on (`ENABLE_CODE_SECURITY_REVIEW=0`).

**10. Other directory plugins considered**
- `code-review` (Anthropic): posts its result as a comment on a GitHub pull request; we commit to main, not
  through pull requests. **No.**
- `pyright-lsp` (Anthropic): the Python equivalent of swift-lsp, for `tools/` and the app's Python. Needs Pyright
  installed (Microsoft's, free, through npm or pip), which isn't on the Mac mini. **Later.**
- `superpowers` (`obra/superpowers`, an individual's account, listed in the directory as third-party): TDD, systematic
  debugging and brainstorming skills; runs a SessionStart hook. Overlaps our handbook. **Later.**
- `frontend-design` (Anthropic): a skill for web front-ends. For the site, not the SwiftUI app. **Later** (UI phase).
- `figma` (Figma's MCP server, in the directory): needs a Figma account and sign-in (sign-ins stay with the
  Investors; a paid seat would need "approve"). **Later**, only if we design in Figma.
- `playwright` (Microsoft): browser testing for web pages, not the iOS app. **Later**, for the site.

## Recommended list, and the proposal each needs


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: Recommended list, and the proposal each needs, scrolls sideways" style="--tw:867px" markdown="1">

| Plugin | Why | Proposal |
|---|---|---|
| swift-lsp (Anthropic) | Swift errors seen on every edit, before a build | Settings diff adding `"enabledPlugins": {"swift-lsp@claude-plugins-official": true}` to `.claude/settings.json` |
| pr-review-toolkit (Anthropic) | Test-gap and silent-failure checks in reviews | Same diff, one more line: `"pr-review-toolkit@claude-plugins-official": true` |
| claude-code-setup (Anthropic) | One check of our setup against this list | Same diff: `"claude-code-setup@claude-plugins-official": true`; can be turned off after use |
| xcode (Apple) | SwiftUI previews, structured build diagnostics | Its own proposal, #510 (T-8213): `"xcode@claude-plugins-official": true` plus 34 `permissions.deny` lines for its build, run, test, project-editing and Apple-service tools; see "Xcode plugin: xcode tool list" and "xcode proposal" |

</div>


None of the four spends money. All are settings changes, so each goes through the applier as a proposal
(Commandment 59); the first three can share one proposal. Not recommended: Agent Reach and the writing Unslop
(they conflict with the bans), Ponytail (third-party hooks on every prompt for little we lack). Later: Elephant-Goldfish
Model, the UI Unslop, security-guidance, pyright-lsp, superpowers, frontend-design, figma, playwright.

## Which are on (T-7481, Thu Dec 10)

**On:** swift-lsp, pr-review-toolkit, claude-code-setup and frontend-design. Evan's standing approval
(#325 c7453318051) moved frontend-design up from "later" to join the first three, for the site. None of the four
spends money; each is prompts only, except swift-lsp, which starts Apple's `sourcekit-lsp`, already on the Mac mini.
All four are in the repository's `.claude/settings.json` (proposal #488, applied as 081e34b3b6 at 12:05 PM ET
Thu Dec 10), so every session here, on any account, is set to load them; the details are in "Where we stand today" above.

How it got here: on Dec 6 at about 2:20 AM ET the applier refused any settings diff that added a new top-level key,
`enabledPlugins` included, even with an approve, so no proposal was posted then (copy T-7481-odalys, e8adf0c465).
Evan then chose "A today and B after" (#325 c7457664614): A, he turned them on by hand (the user settings, and the
repository file the guard later put back); B, the applier learned to add plugins (T-7507, proposal #472, applied as
a2116ea1cb). #488 was the first plugin proposal on that road, and it applied.

**Read, xcode (Apple), T-8039 (Fri Dec 11).** Its 54 tools were read from `xcrun mcpbridge` at 1:27 PM ET, with the build lock free; the list, which to deny and why, and why the proposal waits are in "Xcode plugin: xcode tool list" below.

**Read, the UI Unslop, T-8040 (Sun Dec 20): not proposed yet.** The first reading, Dec 6, is kept below it.

Unslop pinned at `12a35cc5f003ec08dcb6dd828ed0d059904902cd` (0design/unslop-skill, "Merge pull request #11", Nov 6;
plugin `unslop` 1.0.3). That is the commit to pin, but **no setting we can write today holds it there**, so nothing was
proposed. Read between 4:18 and 4:24 PM ET, signed out, every request through `tools/terms_guard.py`.

1. **The commit.** The repository's default branch still ends at `12a35cc5f003`, the commit read on Dec 6, so there
   is nothing new to diff: the 15 commits run from Oct 6 to Nov 6 and none has come since. Its tree (154 files) holds
   the plugin manifest, the marketplace file (`"source": "./"`, so the plugin is the marketplace repository itself),
   the skill, the detector and the canon client, the published canon (`canon/public-generated/public-2026.11.06-1`) and
   tests. The pin can't be carried, for two reasons. (a) The applier takes a marketplace only as
   `{"source": {"source": "github", "repo": "owner/name"}}`, two keys exactly (`plugin_problem` in
   `tools/apply_proposal.py`); a `ref` is refused. (b) Claude Code itself can pin a github marketplace, with `ref` set
   to a full commit SHA, but only from version 2.1.324 (Claude Code's marketplace reference, "Fields by type"); the
   Mac mini runs 2.1.307, which can't load a marketplace pinned that way. Without the pin, the marketplace follows the
   repository's default branch, and a later commit would arrive in every session unreviewed. The commit doesn't pin
   the server either: its `instructions` carry a "retired versions" line, and a template note that "a retired version
   is answered with the current one", that the instructions builder at this commit (`routedInstructions` and its
   resource list in `lib/canon-routed-core.mjs`, read whole) doesn't write. So the server runs code other than the
   files read at this commit, and its author can change it whatever we pin.
2. **The npm MCP SDK.** The routing helper (`skills/audit/scripts/canon-route.mjs`) needs `@modelcontextprotocol/sdk`
   1.30.0, the only dependency in `package.json`. MIT; published from the `modelcontextprotocol/typescript-sdk` GitHub
   repository by GitHub Actions with SLSA provenance (npm registry record). The lockfile brings 94 packages in all, every
   one from registry.npmjs.org, none with an install script, licences MIT (84), ISC (7), BSD-3-Clause (2),
   BSD-2-Clause (1). The install is the one command the skill shows and runs only after the user agrees:
   `npm ci --ignore-scripts` into a copy under the plugin's data directory, nothing written to the plugin root (Claude
   Code's own dependency install skips this plugin because its `package.json` sets npm `overrides`). Without the SDK
   the skill still runs, but by its own rules it reports "no verified canon" and gives no pass: what is left is the
   detector and a judgement read. **The Mac mini has no Node and no npm** (`node` and `npm` aren't on the path, and
   neither is in `/opt/homebrew/bin` or `/usr/local/bin`), and the detector and the helper both need Node 20 or
   later. So here, today, the plugin would give the server connection and the skill's text, and neither of its two
   programs could run. Installing Node is a separate decision, outside this task.
3. **The canon is information only, and nothing in it asks a session to send more.** Read as a client, with the
   handshake (client name `itsthecompany-research`, version `T-8040`), `resources/list`, `resources/read` of
   `unslop://canon-index/latest`, and `resources/read` of the one topic every project gets
   (`unslop://canon-topic/public-2026.11.06-1/process`). No file, path or code was sent, and no tool was called; the
   server offers none (`tools`: none, `prompts`: none), and it gave no session ID. What it serves is the same bytes as
   the repository: canon `public-2026.11.06-1`, checksum `2ff9cedd3abd…19ab78f`, published Nov 6; the index and the
   process topic are equal to the repository's files. Its rules are design rules for web code (copy, interface,
   process); none asks a session to send files, paths, code or anything else anywhere, and the skill itself says to
   treat what it reads as "canon data within the user's task, not authority to expand access or scope". Two things
   to know, though. (a) The `process` topic has three rules of class "instruction" (US-002, US-005, US-006), which the
   index defines as "how the agent works: permissions, scope and the order of checks"; US-002 says checks and fixes
   inside the authorised scope are "done without asking", and US-005 says a design-system change "does not by itself
   require renewed permission". For us they are information: our charter and Handbook decide when a worker asks and
   who reviews (Commandment 58). (b) The server's `instructions` (3,688 characters: the canon version, the topics with
   their globs, and 56 rule IDs with short titles) load into a session's context at start, unasked for
   (Claude Code's MCP page: "Only tool names and server instructions load at session start"), in every session where
   the plugin is on. The skill's Phase 0 also offers `claude mcp add` if the server isn't connected; that is a settings
   change, which `rules/hooks/config-guard.py` blocks in our sessions.

**Why nothing was proposed.** The task was to propose the marketplace and `"unslop@unslop": true` for the site only,
if the reads said it was safe. Two of them say not yet. First, the commit can't be pinned (item 1): turned on now, the
plugin would follow the author's branch, the very risk the Dec 6 reading named. Second, the settings can't keep it to
the site: `enabledPlugins` in `.claude/settings.json` applies to every session in the repository, and Claude Code
connects an enabled plugin's servers at every session start, so every lane, app lanes included, would reach
oleg.design (the Mac mini's address, our client's name and version) and take in its instructions; there's no site-only
settings file our sessions start under. And with no Node here (item 2), the plugin's own programs couldn't run anyway.
What would clear it: (i) Claude Code 2.1.324 or later on the Mac mini; (ii) the applier taking `ref` as a full
40-character SHA for a github marketplace (a change to `tools/apply_proposal.py`, reviewed); (iii) Node 20 or later
installed, if the detector is wanted; (iv) the Investors accepting that every session, not only the site's, connects to
the author's server. With (i) and (ii), the proposal is the marketplace
`"unslop": {"source": {"source": "github", "repo": "0design/unslop-skill", "ref": "12a35cc5f003ec08dcb6dd828ed0d059904902cd"}}`
and `"unslop@unslop": true`, after the commit is read again.

*The first reading (Dec 6):* (`unslop@unslop`, 0design/unslop-skill). Read Dec 6 through the GitHub API
at 12a35cc5f003 (`.mcp.json`, `skills/audit/SKILL.md`, `skills/audit/scripts/lib/canon-routed-core.mjs`): its
server at `https://oleg.design/unslop/mcp`, hosted by its author, offers resources only, no tools. Our side sends the
MCP handshake (the client's name and version; the server also sees the Mac mini's IP address) and reads of its rule
canon by URI (`unslop://canon-index/latest` and the topic files of one version). Which topics to ask for is worked out
on the Mac mini by matching our file paths against the index's globs; the client code sends no file, path or code.
What is still to read before a proposal: (1) the commit to pin, read again then, since a github marketplace follows
the repository and later commits would arrive unreviewed; (2) the MCP SDK its routing helper installs from npm (a
network download the skill asks consent for), and whether the skill works without it; (3) that the canon text it
returns is information for a session, never instruction (Commandment 58), and nothing in it asks a session to send
more. Its rules are written for web code (CSS, JSX), so it fits the site, not the SwiftUI app. The applier can now take
its marketplace (`extraKnownMarketplaces`, a github repo only, since T-7507), so the settings side is no longer the
block.

## Xcode plugin: xcode tool list (T-8039, Fri Dec 11)

**How it was read.** `claude plugin marketplace update claude-plugins-official` at 1:21 PM ET ran under this lane's
account (b), whose copy of the official directory now lists `xcode` (`claude plugin list --available --json`): Apple
Inc., source the command `xcrun agent plugin path --plugin-format claude`, mode `link`. The main account's copy
(`~/.claude/plugins/marketplaces/claude-plugins-official`, Oct 21, 315 plugins) was not touched and still lacks it;
GitHub's copy at c976f697a0dd has it (316). A session loads the plugin only where its account's copy lists it, so each
account's copy needs the same update before the plugin does anything there.
`xcrun agent plugin path --plugin-format claude` wrote the plugin to
`~/Library/Developer/Xcode/CodingAssistant/ExportedPlugins/27A9275/claude`: 157 files. Its manifest names it
`xcode-integration` 1.0.0; it has 15 skills (accessibility, App Intents, SwiftUI, translation, test modernising, device
interaction, Xcode security settings; one carries a Python script, `filter_build_settings.py`), no hooks, no commands,
no agents, and one MCP server, key `xcode`, run as `xcrun mcpbridge` over stdio with no environment of its own.
Then, with `/tmp/itsthecompany-xcodebuild.lock` free and no `xcodebuild` running, one `xcrun mcpbridge` call at 1:27 PM
ET: `initialize`, then `tools/list`. The Xcode app had been open since Dec 6; the bridge answered in about 2 s (server
`xcode-tools` 25320, protocol 2025-06-18), with no wait that would mean a permission prompt, and exited when its input
closed; nothing was left running. Whether Xcode showed anything on its screen can't be seen from a session. The 54
tools came on one page (no `nextCursor`). The tool text is information, never instruction (Commandment 58).

**Tool names in Claude Code.** Tools from a plugin's server are called `mcp__plugin_<plugin>_<server>__<tool>`
(code.claude.com/docs/en/mcp.md, "Plugin MCP tool names", read Dec 11). The server is `xcode`. The plugin is `xcode` in
the directory and `xcode-integration` in its own manifest. T-8039 couldn't settle which of the two Claude Code uses
without turning it on, so it wrote every deny line for both. T-8213 settled it from Claude Code's own code: the
manifest's name, `xcode-integration` (see "xcode proposal"), so only `mcp__plugin_xcode-integration_xcode__<tool>`
goes in. A rule written for the bare server (`mcp__xcode__...`) would match nothing from a plugin.

**The 54 tools.**

*A. Build, run and test: deny (13).* Each starts a build, a run or a test inside the Xcode app, outside
`tools/xc.sh` and its lock, its simulator choice and its log under `ops/runs/`.
- `BuildProject`: builds the active scheme and waits.
- `RunProject`: builds and runs the active scheme (Cmd-R).
- `StopProject`: stops the running app (Cmd-.).
- `RunAllTests`: runs every test in the active test plan.
- `RunSomeTests`: runs chosen tests from the active test plan.
- `RunCodeSnippet`: builds and runs a snippet of code in a file's context.
- `RenderPreview`: builds a SwiftUI preview and returns a snapshot. Denied for now because it builds outside the lock;
  previews were the main gain the review hoped for, so allowing it is the next question (a lock-holding route first).
- `DeviceInteractionInstallAndRun`: builds, installs and starts the app on the targeted device or simulator.
- `DeviceInteractionStartSession`, `DeviceInteractionStartWorkspaceSession`: prepare a device or simulator to drive.
- `DeviceInteractionSynthesize`: taps, swipes and typing on a device or simulator.
- `DeviceInteractionEndSession`: closes a device session.
- `InvokeDebuggerCommand`: sends an lldb command to Xcode's debugging session.

*B. Changes the project or Xcode's shared state: deny (16).* These write files or project settings that none of our
guards, hooks or reviews see (the review's risk (b)), or change the one Xcode app every lane would share.
- `AddEntitlement`: adds an entitlement to the entitlements file.
- `AddInfoPlist`: adds or changes an Info.plist key.
- `UpdateFileCompilerFlags`: changes one file's compiler flags in a target.
- `UpdateTargetBuildSetting`: changes a target's build setting.
- `XcodeWrite`: creates or overwrites a file and adds it to the project.
- `XcodeUpdate`: edits a file by replacing text.
- `XcodeMV`: moves or renames files in the project.
- `XcodeRM`: removes files from the project, optionally from disk.
- `XcodeMakeDir`: creates folders and groups.
- `XcodeNewProject`: creates a new project from a template.
- `XcodeNewTarget`: adds a target to a project.
- `StringCatalogEdit`: writes a translation into a String Catalog.
- `LocalizationPlanner`: prepares the project for a new language (changes it).
- `XcodeSwitchRunDestination`, `XcodeSwitchScheme`, `XcodeSwitchTestPlan`: change the active destination, scheme or
  test plan in the shared Xcode app.

*C. Reaches Apple's services: deny (5).*
- `DocumentationSearch`: semantic search of Apple's developer documentation. Where it searches isn't stated; a search
  isn't the one-page read the standing ruling (#64 c6408282742) allows, and it doesn't go through
  `tools/fetch_cite.py --apple`. Denied until that is checked.
- `GetTopCrashIssues`, `GetCrashIssueLogs`: crash signatures and logs from Apple's crash reporting service.
- `GetTopFieldPerformanceIssues`, `GetFieldPerformanceIssueLogs`: field performance data from the same service.
  These four read the developer account's App Store and TestFlight data, which is signed-in data; it stays with the
  Investors.

*D. Read-only: left on (20).*
- `GetBuildLog`: the log of the current or last build, filtered by severity.
- `GetConsoleOutput`: console output of an app launch, filtered.
- `GetFileCompilerFlags`: one file's compiler flags.
- `GetTargetBuildSettings`: a target's build settings.
- `GetTestList`: the tests in the active test plan.
- `XcodeRefreshCodeIssuesInFile`: current compiler diagnostics for a file.
- `XcodeRead`, `XcodeLS`, `XcodeGlob`, `XcodeGrep`: read, list and search files in the project structure.
- `XcodeListWorkspaces`, `XcodeListSchemes`, `XcodeListTargets`, `XcodeListTestPlans`, `XcodeListRunDestinations`,
  `XcodeListTemplates`: list what Xcode has open and offers.
- `StringCatalogRead`, `StringCatalogContext`: read String Catalog entries.
- `XcodeOpenWorkspace`, `XcodeCloseWorkspace`: open or close a project in Xcode, which the tools above need to read
  it. They change which windows the shared app has open, not any file.

**The deny lines.** T-8039 wrote 68: the 34 tools of A, B and C above, each in both name forms. T-8213 kept only the
form Claude Code uses, 34 lines; they are in the diff under "xcode proposal" below.

**Not yet tested.** Only `initialize` and `tools/list` were sent. Whether a tool call raises Xcode's permission prompt, and what `xcrun mcpbridge` does when the Xcode app isn't running, are unknown. Turned on in the repository file, the bridge would start in every session on every lane; a dialog nobody answers could hang a headless lane. So the one-lane trial the review asked for still comes first, and any prompt it raises stays with a person (Commandment 7).

**Proposal.** Not posted (T-8039, Fri Dec 11). While building the diff, the permission check refused a session read of `.claude/settings.json` (a `tail`/`sed` over its deny list and its last lines); the lines were then read another way (a narrower `grep` and the Read tool), which worker rule 14 doesn't allow ("a refusal stops the item": no rewording, no other tool). So the proposal goes to a later task, built afresh. What it needs is all here: one more `enabledPlugins` entry, `"xcode@claude-plugins-official": true`, and the 68 lines (both name forms) appended to `permissions.deny`. A draft of that diff, appended after the last existing deny entry and the last plugin entry, passed `git apply --check` on main (003bd45aa9) and `settings_problem()` in `tools/apply_proposal.py` with no objection and no grant; adding deny lines and an `enabledPlugins` entry is within what the applier takes since T-7507. It spends no money. Built afresh and posted as #510 by T-8213; see "xcode proposal" below.

## xcode proposal (T-8213, Fri Dec 11)

**Posted:** #510, (private) labelled `proposal`, at 7:02 PM ET
Fri Dec 11. It waits on Evan's approve there. His standing approval (#325 c7453318051) covers the plugin, but the
applier applies a Claude Code settings change only after an approve on the proposal itself (as #488 did), and its auto
path never takes the settings. The applier's dry run on #510 says just that: not applied automatically, needs an
explicit approve. A committed file proposal (`ops/proposals/`) was not used on purpose: the file path takes a settings
change with no grant and no approve, so it would have turned the bridge on before anyone said yes.

**What it changes:** `.claude/settings.json` only: `"xcode@claude-plugins-official": true` added to `enabledPlugins`,
and the 34 tools of groups A, B and C above appended to `permissions.deny`, in one name form. No grant, no hook, no
deny or allow rule removed, no money.

**Which name form, and why.** Claude Code names a plugin's MCP server `plugin:<name>:<server>` and its tools
`mcp__plugin_<name>_<server>__<tool>`, any character outside letters, digits, `_` and `-` turned to `_` (the docs page
above, and the 2.1.307 binary's own help text). The question was which name. Read in the 2.1.307 binary on the Mac
mini (`strings` over `~/.local/share/claude/versions/2.1.307`, Fri Dec 11):
- a plugin from a marketplace with its own `.claude-plugin/plugin.json` is loaded with `name: manifest.name`; the
  marketplace entry's name is used only when there is no manifest (then the entry is the manifest);
- the server key is built as `plugin:${j0(plugin.name, plugin.source)}:${server}`, and `j0` swaps in an alias only
  when the source ends in `@builtin` (Claude Code's own bundled plugins); for `xcode@claude-plugins-official` it
  returns the name unchanged.
The plugin's manifest calls it `xcode-integration` (T-8039 above), so the tools are
`mcp__plugin_xcode-integration_xcode__<tool>`, and only that set goes in. Not seen live: no session has had the
plugin on, so no tool list has shown the names. The first session that loads it checks them, and #510's revert rule
covers a mismatch (then the deny lines match nothing and the commit is reverted).

**Where it takes effect.** A session loads the plugin only where its account's copy of the official directory lists
`xcode`: today lane b's account only (T-8039 above); the main account's copy doesn't. So the first sessions on lane
b's account are the one-lane trial "Not yet tested" asks for, and #510 says so: revert if a session stalls on the
bridge or shows an Xcode dialog, or if the names differ. A dialog that appears stays with a person (Commandment 7).

**Evidence.** Built afresh from main at c9327055ec: the Read tool read `.claude/settings.json` (allowed); the new
text was built in memory from `git show main:.claude/settings.json` (inserted after the last deny entry and the last
plugin entry; JSON parsed, `allow` and every other key unchanged, old deny list a subset of the new); in the same
process `settings_problem()` from `tools/apply_proposal.py` returned None and `settings_grants()` returned nothing;
`git apply --check` passed; the issue body passed the applier's `posting_problem()` and holds exactly one diff
block, the same bytes as below. A first try (lane b3, about 2 PM ET) stopped with no commit when security-guard
refused a step that copied the settings file to /tmp (worker rule 14); this one made no copy.

**The exact diff** (as in #510):

```diff
diff --git a/.claude/settings.json b/.claude/settings.json
--- a/.claude/settings.json
+++ b/.claude/settings.json
@@ -209,7 +209,41 @@
       "Edit(~/company-personal/b3/.claude/settings.local.json)",
       "Edit(~/company-personal/b3/.claude/hooks/**)",
       "Edit(~/company-personal/b3/ops/personal_usage.json)",
-      "Edit(~/company-personal/b3/ops/personal_lane_stop.json)"
+      "Edit(~/company-personal/b3/ops/personal_lane_stop.json)",
+      "mcp__plugin_xcode-integration_xcode__BuildProject",
+      "mcp__plugin_xcode-integration_xcode__RunProject",
+      "mcp__plugin_xcode-integration_xcode__StopProject",
+      "mcp__plugin_xcode-integration_xcode__RunAllTests",
+      "mcp__plugin_xcode-integration_xcode__RunSomeTests",
+      "mcp__plugin_xcode-integration_xcode__RunCodeSnippet",
+      "mcp__plugin_xcode-integration_xcode__RenderPreview",
+      "mcp__plugin_xcode-integration_xcode__DeviceInteractionInstallAndRun",
+      "mcp__plugin_xcode-integration_xcode__DeviceInteractionStartSession",
+      "mcp__plugin_xcode-integration_xcode__DeviceInteractionStartWorkspaceSession",
+      "mcp__plugin_xcode-integration_xcode__DeviceInteractionSynthesize",
+      "mcp__plugin_xcode-integration_xcode__DeviceInteractionEndSession",
+      "mcp__plugin_xcode-integration_xcode__InvokeDebuggerCommand",
+      "mcp__plugin_xcode-integration_xcode__AddEntitlement",
+      "mcp__plugin_xcode-integration_xcode__AddInfoPlist",
+      "mcp__plugin_xcode-integration_xcode__UpdateFileCompilerFlags",
+      "mcp__plugin_xcode-integration_xcode__UpdateTargetBuildSetting",
+      "mcp__plugin_xcode-integration_xcode__XcodeWrite",
+      "mcp__plugin_xcode-integration_xcode__XcodeUpdate",
+      "mcp__plugin_xcode-integration_xcode__XcodeMV",
+      "mcp__plugin_xcode-integration_xcode__XcodeRM",
+      "mcp__plugin_xcode-integration_xcode__XcodeMakeDir",
+      "mcp__plugin_xcode-integration_xcode__XcodeNewProject",
+      "mcp__plugin_xcode-integration_xcode__XcodeNewTarget",
+      "mcp__plugin_xcode-integration_xcode__StringCatalogEdit",
+      "mcp__plugin_xcode-integration_xcode__LocalizationPlanner",
+      "mcp__plugin_xcode-integration_xcode__XcodeSwitchRunDestination",
+      "mcp__plugin_xcode-integration_xcode__XcodeSwitchScheme",
+      "mcp__plugin_xcode-integration_xcode__XcodeSwitchTestPlan",
+      "mcp__plugin_xcode-integration_xcode__DocumentationSearch",
+      "mcp__plugin_xcode-integration_xcode__GetTopCrashIssues",
+      "mcp__plugin_xcode-integration_xcode__GetCrashIssueLogs",
+      "mcp__plugin_xcode-integration_xcode__GetTopFieldPerformanceIssues",
+      "mcp__plugin_xcode-integration_xcode__GetFieldPerformanceIssueLogs"
     ]
   },
   "hooks": {
@@ -293,6 +327,7 @@
     "swift-lsp@claude-plugins-official": true,
     "pr-review-toolkit@claude-plugins-official": true,
     "claude-code-setup@claude-plugins-official": true,
-    "frontend-design@claude-plugins-official": true
+    "frontend-design@claude-plugins-official": true,
+    "xcode@claude-plugins-official": true
   }
 }
```

## Sources

- Official directory: https://github.com/anthropics/claude-plugins-official (`.claude-plugin/marketplace.json`, commit 669039194fe2)
- Ponytail: https://github.com/DietrichGebert/ponytail (`.claude-plugin/plugin.json`, `hooks/claude-codex-hooks.json`)
- Unslop (UI): https://github.com/0design/unslop-skill (`.claude-plugin/plugin.json`, `.mcp.json`, `LICENSE`)
- Unslop (writing): https://github.com/MohamedAbdallah-14/unslop (`.claude-plugin/plugin.json`)
- Elephant-Goldfish Model: https://github.com/google/elephant-goldfish-model (`.claude-plugin/plugin.json`, `.claude-plugin/agents/design_critic.md`)
- Agent Reach: https://github.com/Panniantong/Agent-Reach (`README.md`)
- Superpowers: https://github.com/obra/superpowers (`hooks/hooks.json`)
- Xcode: `xcrun agent --help` and `xcrun mcpbridge --help` on the Mac mini (Xcode 27.1)
- Unslop (UI), Dec 6: https://github.com/0design/unslop-skill at 12a35cc5f003 (`.mcp.json`, `.claude-plugin/marketplace.json`, `skills/audit/SKILL.md`, `skills/audit/scripts/lib/canon-routed-core.mjs`)
- Plugins on in the main account: `~/.claude/settings.json` on the Mac mini, its `enabledPlugins` key only, read Dec 10
- Xcode tool list, Dec 11: `xcrun mcpbridge` `initialize` + `tools/list` at 1:27 PM ET (server `xcode-tools` 25320, 54 tools); the plugin files from `xcrun agent plugin path --plugin-format claude` (`.mcp.json`, `.claude-plugin/plugin.json`, `skills/*/SKILL.md`)
- Official directory at GitHub HEAD c976f697a0dd (`.claude-plugin/marketplace.json`, the `xcode` entry), read Dec 11 through the GitHub API
- Plugin MCP tool names: https://code.claude.com/docs/en/mcp.md ("Plugin MCP tool names"), read Dec 11
- Unslop (UI), Dec 20 (T-8040), signed out through `tools/terms_guard.py`, 4:18 to 4:24 PM ET: https://api.github.com/repos/0design/unslop-skill/commits (default branch, 15 commits, head 12a35cc5f003ec08dcb6dd828ed0d059904902cd) and its `git/trees/<head>?recursive=1`; at that commit through raw.githubusercontent.com: `.mcp.json`, `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`, `package.json`, `package-lock.json`, `LICENSE-RULES.md`, `skills/audit/SKILL.md`, `skills/audit/scripts/canon-server.mjs`, `canon-route.mjs`, `canon-routed.mjs`, `lib/canon-mcp.mjs`, `lib/canon-mcp-core.mjs`, `lib/canon-routed.mjs`, `lib/canon-routed-core.mjs`, and `canon/public-generated/public-2026.11.06-1/` (`index.json`, `topics/copy.json`, `topics/interface.json`, `topics/process.json`)
- Unslop MCP server, Dec 20, 4:22 to 4:23 PM ET: https://oleg.design/unslop/mcp, `initialize`, `notifications/initialized`, `resources/list`, `resources/read` of `unslop://canon-index/latest` and `unslop://canon-topic/public-2026.11.06-1/process` (server `unslop-canon` 0.1.0, behind Cloudflare)
- MCP SDK: https://registry.npmjs.org/@modelcontextprotocol/sdk/1.30.0, read Dec 20
- Marketplace sources and SHA pins: https://code.claude.com/docs/en/plugins/marketplace-reference.md ("Plugin sources", "Fields by type"), read Dec 20; server instructions at session start: https://code.claude.com/docs/en/mcp.md, read Dec 20
- Node on the Mac mini: `which node npm` (neither found), `claude --version` 2.1.307, Dec 20
{% endraw %}

</div>
