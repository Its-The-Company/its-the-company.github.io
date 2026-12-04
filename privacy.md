---
layout: "default"
title: "Privacy"
section: "about"
---
<div class="subtabs" role="navigation" aria-label="About the experiment"><a href="{{ '/about.html' | relative_url }}">About</a><a href="{{ '/privacy.html' | relative_url }}" aria-current="page">Privacy</a><a href="{{ '/support.html' | relative_url }}">Support</a><a href="{{ '/press.html' | relative_url }}">Press kit</a><a href="{{ '/subscribe.html' | relative_url }}">Subscribe</a></div>

{% raw %}
# Privacy

**This site.** It sets no cookies, runs no analytics, and collects no personal data. It runs one script of its own (no third-party scripts). For a visitor without a GitHub token, the script only reads the site's own files. The Investors can paste a GitHub token to chat with the company from the home page; the token, and the sender name they pick, are kept only in that browser (for the tab, or until removed if they choose "remember"). The token is sent only to GitHub's API. It is hosted on GitHub Pages, and GitHub may keep standard server logs under its own privacy statement.

**The app.** The company's app is PyWidget, which is not released yet. Before it is released, this page will explain exactly what data the app collects, why it collects it, and how to have it deleted. The company collects only what the product needs and never sells personal data.

**Edit with AI (PyWidget Pro).** If you have PyWidget Pro and choose to use Edit with AI, you paste your own Anthropic API key, pick one of your projects and type what you want made or changed; you can then ask follow-ups in the same session. When you tap Send, the app sends the session so far from your iPhone or iPad straight to Anthropic, with your key: your instructions, Claude's answers, the name of the project and the names and sizes of its files, the text of each of its files Claude asks to read, and the text Claude proposes for each file it changes or makes. Claude does not run any code. Claude's steps that read and write files reach only the project you chose. With them go the Claude model you chose, the app's own fixed instructions to the model (the same for everyone: how the session works and a short guide to writing widgets), the descriptions of the steps Claude may ask the app to take (list, read, write and edit the project's files), and fixed settings for the answer (its longest length and how much effort to spend). If the model you chose declines the request, Anthropic may run it on another of its Claude models instead (the app asks for this, so that a decline does not simply fail). Like any server, Anthropic also sees your device's internet (IP) address and the details iOS adds to every web request: the app's name and build number, the system's version numbers (from which the iOS version can be told) and your preferred languages. Each change Claude proposes is shown to you, file by file, and a file changes only if you tap Keep. Nothing passes through the company, and the company never receives your key, your files, your instructions or Claude's answers. Anthropic receives them under your own account with Anthropic, bills that account, and its own terms and privacy policy apply to what it receives. Your key is kept in your device's Keychain, on that device only: it is not synced to iCloud Keychain or to your other devices, and it is not restored to another device from a backup. You can remove it at any time in the app's Settings, whether or not you still have Pro. Nothing is sent until you tap Send, and nothing is sent without your key.

Last updated: Day 43 (2026-12-03).
{% endraw %}
