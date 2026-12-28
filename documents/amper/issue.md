---
layout: "default"
title: "Hiding Python in the Builder: four questions, with pictures"
section: "documents"
description: "You asked for mockups before we build. Here they are, on one small widget that counts the days to a trip and shows the weather there."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/issue.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 67 · Sun Dec 27</span><span><code>pywidget/docs/design/python-switch/issue.md</code></span></div><h1>Hiding Python in the Builder: four questions, with pictures</h1><p class="meta">Mockup screens are drawn; they go public after creative approval.</p></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
You asked for mockups before we build. Here they are, on one small widget that counts the days to a trip and shows the weather there.

In all of them, each piece of Python gets a card in plain words: what it does, what you can set, what it gives right now, and which sites it can reach. The pictures are drawings. We counted taps on them ourselves. Nobody outside the company has tried them.

**1. What should Show Python do?**

- **A.** Open that piece of code at once, ready to change. The first time, a small note under it offers the switch.
- **B.** Offer to turn Python on first, and then open it. This was your first idea.
- **C.** Open it to read, with an Edit button.

We recommend **A**. In B, someone who says Not Now has code on their phone that they can't see until they turn the switch on. Apple's rule for apps that teach code says the code the app provides must be completely viewable and editable. A is easier to show a reviewer. Your idea of offering the switch is still there, as the small note.



**2. Where should the cards be?**

- **A.** In a list called Data, where Code is today, and from any layer that shows one of the values. This was your first idea.
- **B.** Inside Setup, under the settings.
- **C.** Only from a layer.

We recommend **A**. Setup stays the page of things to change. In C, a piece that no layer uses yet can't be reached. The taps are nearly the same in all three, so that isn't a reason.



**3. When does AI's change count?**

- **A.** At once, as today, with before and after added.
- **B.** Only when you say yes, every time.
- **C.** At once, with Keep or Undo. But if it would open a new site or use a new permission or a saved key, or Amper can't tell, it asks before the new code runs.

We recommend **C**. Undo can put the code back, but it can't take back a visit to a site. B looks safer, but to show you the new number Amper has to run the new code first. So B would need the question about a new site too, and then a second yes. Amper can't always tell which site a piece of code opens. When it can't, it says so and asks.



**4. One switch for both?**

- **A.** One switch, Python and Scripts. It shows Code and New Python function in the Builder, and your scripts on Home. It takes the place of the Scripts on Home switch you approved.
- **B.** Two switches, one for each.

We recommend **A**. It starts off for new people. Python still runs when it's off, and Show Python still opens it.



**You also asked if all Python should have a plain description.** Yes for every piece that has a card, and no for small helpers nobody meets. The maker, you or AI can write it. If there is none, the card still works, because writing one with AI needs Pro and a key.

**On App Review:** we think this lowers the risk. We can't promise a pass.

You can answer like this: 1A 2A 3C 4A.
{% endraw %}

</div>
