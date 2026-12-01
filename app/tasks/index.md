---
layout: "default"
title: "App tasks"
section: "app"
description: "The app's open tasks as a graph: what is being built, what can't start and why. Redrawn every 15 minutes."
---
<style>.tg-head p{max-width:var(--measure)}
.tg-in{position:absolute;opacity:0;width:1px;height:1px}
.tg-sw{display:inline-flex;align-items:center;gap:10px;min-height:44px;cursor:pointer;font-weight:600}
.tg-sw::before{content:"";flex:none;width:36px;height:22px;border-radius:11px;background:var(--grey-bg);
  box-shadow:inset 0 0 0 1px var(--line);background-image:radial-gradient(circle at 11px 11px,#fff 8px,transparent 8.5px)}
.tg-in:checked+.tg-sw::before{background-color:var(--ok);background-image:radial-gradient(circle at 25px 11px,#fff 8px,transparent 8.5px)}
.tg-in:focus-visible+.tg-sw{outline:2px solid var(--accent);outline-offset:2px;border-radius:6px}
.tg-sw small{display:block;font-weight:400;color:var(--muted)}
ul.tg-key.tg-key{max-width:none}
.tg-key{display:flex;flex-wrap:wrap;gap:8px 20px;margin:8px 0 4px;padding:0;list-style:none;font-size:var(--fs-0)}
.tg-key li{display:flex;gap:8px;align-items:flex-start;flex:1 1 220px;max-width:340px}
.tg-sq{flex:none;width:26px;height:16px;border-radius:3px;border:1px solid #8B8B89;margin-top:2px}
.tg-key b{display:block}.tg-key span span{color:var(--muted)}
.tg-sum{font-weight:600;margin:12px 0 4px}.tg-point{margin:4px 0 12px}
.tg-figs{margin:12px 0}
.tg-fig{margin:0;overflow-x:auto;overscroll-behavior-x:contain;border:1px solid var(--line);border-radius:8px;background:#fff}
.tg-fig:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tg-fig>svg{display:block;max-width:none;height:auto}
.tg-fig a text{text-decoration:underline}.tg-fig a:focus-visible{outline:2px solid var(--accent)}
.tg-fig g[id]{scroll-margin:calc(var(--hdr-h,56px) + 24px) 120px 24px 120px}
.tg-fig g:target rect:first-of-type{stroke:#0B57D0;stroke-width:4}
.tg-star{display:flex;width:30px;height:30px;align-items:center;justify-content:center}
.tg-star .lk-star{margin:0;width:30px;height:30px}
.tg-in:checked~.tg-figs .tg-open,.tg-in:not(:checked)~.tg-figs .tg-all{display:none}
.tg-list ul{columns:2 340px;padding-left:18px;font-size:var(--fs-0)}.tg-list li{break-inside:avoid}
.tg-list code{font-weight:600}.lk-star{all:unset;box-sizing:border-box;flex:none;align-self:flex-start;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;margin:-6px -8px -6px 0;border-radius:50%;font-size:18px;line-height:1;color:var(--muted);cursor:pointer}
.lk-star.on,.lk-star[aria-pressed="true"]{color:var(--amber-fg)}span.lk-star{cursor:default}.lk-star:focus-visible{outline:2px solid var(--accent)}
.lk-q .lk-star{align-self:center}</style>
<div class="lk-home tg-root" data-fav="[&quot;T-3114&quot;,&quot;T-3190&quot;,&quot;T-3219&quot;,&quot;T-3249&quot;,&quot;T-3297&quot;,&quot;T-3339&quot;,&quot;T-3356&quot;,&quot;T-3424&quot;,&quot;T-3425&quot;,&quot;T-3434&quot;,&quot;T-3670&quot;,&quot;T-3751&quot;,&quot;T-3907&quot;,&quot;T-3961&quot;,&quot;T-3978&quot;,&quot;T-3992&quot;,&quot;T-3995&quot;,&quot;T-4010&quot;,&quot;T-4012&quot;,&quot;T-4092&quot;,&quot;T-4097&quot;,&quot;T-4098&quot;,&quot;T-4099&quot;,&quot;T-4101&quot;,&quot;T-4102&quot;,&quot;T-4103&quot;,&quot;T-4104&quot;,&quot;T-4105&quot;,&quot;T-4117&quot;,&quot;T-4123&quot;,&quot;T-4129&quot;,&quot;T-4146&quot;,&quot;T-4161&quot;,&quot;T-4194&quot;,&quot;T-4195&quot;,&quot;T-4196&quot;,&quot;T-4223&quot;,&quot;T-4228&quot;,&quot;T-4247&quot;,&quot;T-4276&quot;,&quot;T-4307&quot;,&quot;T-4314&quot;,&quot;T-4315&quot;,&quot;T-4317&quot;,&quot;T-4583&quot;,&quot;T-4587&quot;,&quot;T-4616&quot;,&quot;T-4617&quot;,&quot;T-4619&quot;,&quot;T-4817&quot;,&quot;T-5675&quot;,&quot;T-5919&quot;]" data-repo="Its-The-Company/itsthecompany"><div class="page-head tg-head"><div class="kicker"><span class="kind blue">Live graph</span><span>Drawn 2026-11-30 11:41 PM ET, again every 15 minutes</span></div><h1>The app's tasks</h1><p>Every open app task: one row per account, as wide as it needs (scroll sideways), nested by category and feature. A task that waits on nothing is in the top row; a task that needs another sits below it, joined by an arrow. A task being built names the account session building it and its stage; a task that can't start names the work holding its files. Star a task or a feature as on Home. Open tasks only, unless you show the finished ones.</p></div>
<input type="checkbox" id="tg-done" class="tg-in"><label for="tg-done" class="tg-sw"><span>Show finished<small>375 merged steps of these features</small></span></label>
<ul class="tg-key"><li><span class="tg-sq" style="background:linear-gradient(90deg,#1D7442 0 4px,#D9EFDF 4px)" aria-hidden="true"></span><span><b>Being built</b><span>an account session holds it: Main 1, Evan&#x27;s 2, Jeremy&#x27;s 1, with its stage (building, review or merging)</span></span></li><li><span class="tg-sq" style="background:#FFFFFF" aria-hidden="true"></span><span><b>Free to start</b><span>waits on nothing and no running work holds its files</span></span></li><li><span class="tg-sq" style="background:linear-gradient(90deg,#B07A00 0 4px,#FBEBB0 4px)" aria-hidden="true"></span><span><b>Can&#x27;t start: files held</b><span>running work shares its files: it names the task and feature holding them and their stage, a link there; the holder lists it back</span></span></li><li><span class="tg-sq" style="background:linear-gradient(90deg,#C8281D 0 4px,#F8D9D5 4px)" aria-hidden="true"></span><span><b>Held</b><span>its issue number, or NO ISSUE (the company&#x27;s to fix)</span></span></li><li><span class="tg-sq" style="background:#F1F1EF" aria-hidden="true"></span><span><b>Waits on an open task above it</b><span>row 2 and down; an arrow from what it needs</span></span></li><li><span class="tg-sq" style="background:#fff;border:2.5px solid #1F4FA8" aria-hidden="true"></span><span><b>Main account</b><span>outline and label of its sessions' work</span></span></li><li><span class="tg-sq" style="background:#fff;border:2.5px solid #8A2C7A" aria-hidden="true"></span><span><b>Evan&#x27;s account</b><span>outline and label of its sessions' work</span></span></li><li><span class="tg-sq" style="background:#fff;border:2.5px solid #0B6563" aria-hidden="true"></span><span><b>Jeremy&#x27;s account</b><span>outline and label of its sessions' work</span></span></li></ul>
<p class="tg-sum">202 open app tasks in 20 features (19 in no feature), 7 account sessions at work. Top row 159: 27 being built, 68 free to start, 28 can't start, 36 held (26 with no issue). 43 wait on a task above.</p>
<p class="tg-point"><b>Held with no session:</b> 1 of main&#x27;s features can&#x27;t be lent for that (a grey note on each). The rule: a feature main holds with no session blocks only the lending of main&#x27;s features that share its files to another account (tools/dispatch.py lend_pick, T-5888); each account&#x27;s own work waits only for work running, so a <span title="What keeps an idea below the top: the cap that applies to it now.">hold</span> makes nothing yellow.</p>
<div class="tg-figs"><figure class="tg-fig tg-open" tabindex="0" role="group" aria-label="The graph, open tasks; scrolls sideways"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5260 3145" width="5260" height="3145" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" role="group" aria-labelledby="tg-o-t tg-o-d"><title id="tg-o-t">The app's tasks as a graph</title><desc id="tg-o-d">202 open app tasks in 20 features, one row per account, by category and feature; rows by what each needs. 7 account sessions at work. Top row: 27 being built, 68 free to start, 28 can't start (running work holds their files), 36 held (26 with no issue).</desc><defs><marker id="tg-o-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#595959"/></marker><marker id="tg-o-arr-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#C8281D"/></marker></defs><rect width="100%" height="100%" fill="#FFFFFF"/><text x="16.0" y="198.0" font-size="13" fill="#111111" font-weight="700">Top row</text>
<text x="16.0" y="214.0" font-size="11" fill="#595959" font-weight="400">waits on nothing</text>
<line x1="16.0" y1="176.0" x2="106.0" y2="176.0" stroke="#111111" stroke-width="2"/>
<text x="16.0" y="644.0" font-size="13" fill="#111111" font-weight="700">Row 2</text>
<text x="16.0" y="660.0" font-size="11" fill="#595959" font-weight="400">needs a task above</text>
<line x1="16.0" y1="622.0" x2="106.0" y2="622.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="838.0" font-size="13" fill="#111111" font-weight="700">Row 3</text>
<text x="16.0" y="854.0" font-size="11" fill="#595959" font-weight="400">needs a row-2 task</text>
<line x1="16.0" y1="816.0" x2="106.0" y2="816.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="1032.0" font-size="13" fill="#111111" font-weight="700">Row 4</text>
<text x="16.0" y="1048.0" font-size="11" fill="#595959" font-weight="400">needs a row-3 task</text>
<line x1="16.0" y1="1010.0" x2="106.0" y2="1010.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="1142.0" font-size="13" fill="#111111" font-weight="700">Row 5</text>
<text x="16.0" y="1158.0" font-size="11" fill="#595959" font-weight="400">needs a row-4 task</text>
<line x1="16.0" y1="1120.0" x2="106.0" y2="1120.0" stroke="#D6D6D3" stroke-width="1"/>
<g id="tg-o-acct-main">
<rect x="120.0" y="12.0" width="5124.0" height="1228.0" rx="14" fill="none" stroke="#1F4FA8" stroke-width="2.5"/>
</g>
<text x="136.0" y="35.0" font-size="17" fill="#111111" font-weight="700">Main account</text>
<text x="263.9" y="35.0" font-size="12" fill="#595959" font-weight="400">2 of 6 sessions at work · 8 features held with no session</text>
<a href="#tg-o-T-4190">
<rect x="136.0" y="45.0" width="139.8" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="1.6"/>
<text x="145.0" y="59.0" font-size="10.5"><tspan fill="#1F4FA8" font-weight="700">Main 1</tspan><tspan fill="#111111"> T-4190 building</tspan></text></a>
<a href="#tg-o-T-5795">
<rect x="281.8" y="45.0" width="139.8" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="1.6"/>
<text x="290.8" y="59.0" font-size="10.5"><tspan fill="#1F4FA8" font-weight="700">Main 2</tspan><tspan fill="#111111"> T-5795 building</tspan></text></a>
<rect x="427.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="443.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="459.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="475.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<text x="493.6" y="59.0" font-size="10.5" fill="#595959" font-weight="400">4 free</text>
<rect x="136.0" y="76.0" width="1036.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="148.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Gallery, Settings and Pro</text>
<g id="tg-o-T-4190">
<rect x="148.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="2.2"/>
</g>
<text x="158.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4190 Settings and Pro: buy, restore, themes</text>
<foreignObject x="512.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4190"></span></foreignObject>
<text x="158.0" y="152.0" font-size="10" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">8 open · IN HAND · MAIN 1 · BUILDING</text>
<g id="tg-o-T-4183">
<rect x="552.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="562.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4183 The Gallery shows, previews and opens every</text>
<text x="562.0" y="134.0" font-size="12" fill="#111111" font-weight="700">premade</text>
<foreignObject x="916.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4183"></span></foreignObject>
<text x="562.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">11 open · HELD, NO SESSION · NO ISSUE · file overlap</text>
<g id="tg-o-T-4191">
<rect x="956.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="966.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4191 VoiceOver and</text>
<text x="966.0" y="134.0" font-size="12" fill="#111111" font-weight="700">large text work on ever…</text>
<foreignObject x="1128.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4191"></span></foreignObject>
<text x="966.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">2 open · HELD, NO SESSION · #414</text>
<text x="966.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">· iPhone check, test machine</text>
<rect x="1180.0" y="76.0" width="612.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1192.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">The 1.0 showcase premades</text>
<g id="tg-o-T-5795">
<rect x="1192.0" y="102.0" width="588.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="2.2"/>
</g>
<text x="1202.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-5795 The 1.0 showcase premades are built and in the Gallery</text>
<foreignObject x="1748.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5795"></span></foreignObject>
<text x="1202.0" y="152.0" font-size="10" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">20 open · IN HAND · MAIN 2 · BUILDING</text>
<rect x="1800.0" y="76.0" width="228.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1812.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">The Builder</text>
<g id="tg-o-T-4477">
<rect x="1812.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1822.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4477 People build a</text>
<text x="1822.0" y="134.0" font-size="12" fill="#111111" font-weight="700">widget from blocks…</text>
<foreignObject x="1984.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4477"></span></foreignObject>
<text x="1822.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">3 open · FREE TO START</text>
<text x="1822.0" y="166.0" font-size="9" fill="#595959" font-weight="700" letter-spacing="0.2">NOT LENT: SHARES FILES WITH HELD</text>
<rect x="2036.0" y="76.0" width="1036.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2048.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">TestFlight and the App Store page</text>
<rect x="2048.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="2058.0" y="119.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="2058.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">2 open tasks</text>
<g id="tg-o-T-4193">
<rect x="2260.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="2270.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4193 TestFlight builds and the App Store page are</text>
<text x="2270.0" y="134.0" font-size="12" fill="#111111" font-weight="700">ready</text>
<foreignObject x="2624.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4193"></span></foreignObject>
<text x="2270.0" y="152.0" font-size="10" fill="#6E4E00" font-weight="700" letter-spacing="0.2">9 open · CAN'T START · HELD BY T-4192 · BUILDING</text>
<g id="tg-o-T-5796">
<rect x="2664.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="2674.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-5796 Internal TestFlight builds carry the test</text>
<text x="2674.0" y="134.0" font-size="12" fill="#111111" font-weight="700">widgets</text>
<foreignObject x="3028.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5796"></span></foreignObject>
<text x="2674.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">8 open · HELD, NO SESSION · NO ISSUE · waits on T-4556, waits on</text>
<text x="2674.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">T-4552, waits on T-0678, waits on T-4557, Investors</text>
<rect x="3080.0" y="76.0" width="440.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3092.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Foundations</text>
<rect x="3092.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="3102.0" y="119.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="3102.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">3 open tasks</text>
<g id="tg-o-T-4476">
<rect x="3304.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="3314.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4476 Projects get one</text>
<text x="3314.0" y="134.0" font-size="12" fill="#111111" font-weight="700">file, one ID and guarded…</text>
<foreignObject x="3476.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4476"></span></foreignObject>
<text x="3314.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">4 open · HELD, NO SESSION · #412</text>
<text x="3314.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">· iPhone check</text>
<rect x="3528.0" y="76.0" width="420.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3540.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">No category (paths outside every area)</text>
<rect x="3540.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="3550.0" y="119.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="3550.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">6 open tasks</text>
<rect x="3956.0" y="76.0" width="228.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3968.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Pages</text>
<g id="tg-o-T-4478">
<rect x="3968.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="3978.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4478 A project shows</text>
<text x="3978.0" y="134.0" font-size="12" fill="#111111" font-weight="700">a full-screen Page that…</text>
<foreignObject x="4140.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4478"></span></foreignObject>
<text x="3978.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">7 open · HELD, NO SESSION · NO</text>
<text x="3978.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">ISSUE · Investors, iPhone check…</text>
<rect x="4192.0" y="76.0" width="1036.0" height="1148.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4204.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Running scripts, device features and the network</text>
<g id="tg-o-T-4187">
<rect x="4204.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="4214.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4187 Scripts run, ask questions and stop cleanly</text>
<foreignObject x="4568.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4187"></span></foreignObject>
<text x="4214.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">5 open · HELD, NO SESSION · NO ISSUE · file overlap, waits on a task</text>
<g id="tg-o-T-4188">
<rect x="4608.0" y="102.0" width="396.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="4618.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4188 Location, steps and notifications work in</text>
<text x="4618.0" y="134.0" font-size="12" fill="#111111" font-weight="700">scripts and widgets</text>
<foreignObject x="4972.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4188"></span></foreignObject>
<text x="4618.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">7 open · HELD, NO SESSION · NO ISSUE · file overlap, waits on a task</text>
<g id="tg-o-T-4189">
<rect x="5012.0" y="102.0" width="204.0" height="1110.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="5022.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4189 Scripts reach</text>
<text x="5022.0" y="134.0" font-size="12" fill="#111111" font-weight="700">any https service…</text>
<foreignObject x="5184.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4189"></span></foreignObject>
<text x="5022.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">5 open · HELD, NO SESSION · NO</text>
<text x="5022.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">ISSUE · refused step, test machine</text>
<text x="16.0" y="1448.0" font-size="13" fill="#111111" font-weight="700">Top row</text>
<text x="16.0" y="1464.0" font-size="11" fill="#595959" font-weight="400">waits on nothing</text>
<line x1="16.0" y1="1426.0" x2="106.0" y2="1426.0" stroke="#111111" stroke-width="2"/>
<text x="16.0" y="2062.0" font-size="13" fill="#111111" font-weight="700">Row 2</text>
<text x="16.0" y="2078.0" font-size="11" fill="#595959" font-weight="400">needs a task above</text>
<line x1="16.0" y1="2040.0" x2="106.0" y2="2040.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="2172.0" font-size="13" fill="#111111" font-weight="700">Row 3</text>
<text x="16.0" y="2188.0" font-size="11" fill="#595959" font-weight="400">needs a row-2 task</text>
<line x1="16.0" y1="2150.0" x2="106.0" y2="2150.0" stroke="#D6D6D3" stroke-width="1"/>
<g id="tg-o-acct-a">
<rect x="120.0" y="1262.0" width="2260.0" height="1008.0" rx="14" fill="none" stroke="#8A2C7A" stroke-width="2.5"/>
</g>
<text x="136.0" y="1285.0" font-size="17" fill="#111111" font-weight="700">Evan's account</text>
<text x="280.6" y="1285.0" font-size="12" fill="#595959" font-weight="400">2 of 2 sessions at work</text>
<a href="#tg-o-T-6501">
<rect x="136.0" y="1295.0" width="150.1" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#8A2C7A" stroke-width="1.6"/>
<text x="145.0" y="1309.0" font-size="10.5"><tspan fill="#8A2C7A" font-weight="700">Evan's 1</tspan><tspan fill="#111111"> T-6501 building</tspan></text></a>
<a href="#tg-o-T-5797">
<rect x="292.1" y="1295.0" width="150.1" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#8A2C7A" stroke-width="1.6"/>
<text x="301.1" y="1309.0" font-size="10.5"><tspan fill="#8A2C7A" font-weight="700">Evan's 2</tspan><tspan fill="#111111"> T-5797 building</tspan></text></a>
<text x="450.2" y="1309.0" font-size="10.5" fill="#595959" font-weight="400">none free</text>
<rect x="136.0" y="1326.0" width="2228.0" height="928.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="148.0" y="1344.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Widgets on the Home Screen</text>
<g id="tg-o-T-5797">
<rect x="148.0" y="1352.0" width="396.0" height="890.0" rx="8" fill="#FFFFFF" stroke="#8A2C7A" stroke-width="2.2"/>
</g>
<text x="158.0" y="1369.0" font-size="12" fill="#111111" font-weight="700">T-5797 Widgets animate smoothly within what Apple</text>
<text x="158.0" y="1384.0" font-size="12" fill="#111111" font-weight="700">allows</text>
<foreignObject x="512.0" y="1353.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5797"></span></foreignObject>
<text x="158.0" y="1402.0" font-size="10" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">12 open · IN HAND · EVAN'S 2 · BUILDING</text>
<g id="tg-o-T-4180">
<rect x="552.0" y="1352.0" width="588.0" height="890.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="562.0" y="1369.0" font-size="12" fill="#111111" font-weight="700">T-4180 Every premade widget draws on the iPhone</text>
<foreignObject x="1108.0" y="1353.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4180"></span></foreignObject>
<text x="562.0" y="1402.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">16 open · FREE TO START</text>
<text x="562.0" y="1416.0" font-size="9" fill="#A70201" font-weight="700" letter-spacing="0.2">ITS OWN LINE CLOSED, STEPS OPEN</text>
<g id="tg-o-T-4181">
<rect x="1148.0" y="1352.0" width="588.0" height="890.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1158.0" y="1369.0" font-size="12" fill="#111111" font-weight="700">T-4181 Widgets refresh on their own and by a tap</text>
<foreignObject x="1704.0" y="1353.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4181"></span></foreignObject>
<text x="1158.0" y="1402.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">21 open · FREE TO START</text>
<g id="tg-o-T-4182">
<rect x="1744.0" y="1352.0" width="396.0" height="890.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1754.0" y="1369.0" font-size="12" fill="#111111" font-weight="700">T-4182 A failing widget says so and can recover</text>
<foreignObject x="2108.0" y="1353.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4182"></span></foreignObject>
<text x="1754.0" y="1402.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">11 open · FREE TO START</text>
<g id="tg-o-T-4185">
<rect x="2148.0" y="1352.0" width="204.0" height="890.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="2158.0" y="1369.0" font-size="12" fill="#111111" font-weight="700">T-4185 Launcher</text>
<text x="2158.0" y="1384.0" font-size="12" fill="#111111" font-weight="700">widgets open the apps a…</text>
<foreignObject x="2320.0" y="1353.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4185"></span></foreignObject>
<text x="2158.0" y="1402.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">2 open · FREE TO START</text>
<text x="16.0" y="2491.0" font-size="13" fill="#111111" font-weight="700">Top row</text>
<text x="16.0" y="2507.0" font-size="11" fill="#595959" font-weight="400">waits on nothing</text>
<line x1="16.0" y1="2469.0" x2="106.0" y2="2469.0" stroke="#111111" stroke-width="2"/>
<text x="16.0" y="3021.0" font-size="13" fill="#111111" font-weight="700">Row 2</text>
<text x="16.0" y="3037.0" font-size="11" fill="#595959" font-weight="400">needs a task above</text>
<line x1="16.0" y1="2999.0" x2="106.0" y2="2999.0" stroke="#D6D6D3" stroke-width="1"/>
<g id="tg-o-acct-b">
<rect x="120.0" y="2292.0" width="1900.0" height="827.0" rx="14" fill="none" stroke="#0B6563" stroke-width="2.5"/>
</g>
<text x="136.0" y="2315.0" font-size="17" fill="#111111" font-weight="700">Jeremy's account</text>
<text x="305.4" y="2315.0" font-size="12" fill="#595959" font-weight="400">3 of 2 sessions at work</text>
<a href="#tg-o-T-6446">
<rect x="136.0" y="2325.0" width="165.4" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#0B6563" stroke-width="1.6"/>
<text x="145.0" y="2339.0" font-size="10.5"><tspan fill="#0B6563" font-weight="700">Jeremy's 1</tspan><tspan fill="#111111"> T-6446 building</tspan></text></a>
<a href="#tg-o-T-4192">
<rect x="307.4" y="2325.0" width="165.4" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#0B6563" stroke-width="1.6"/>
<text x="316.4" y="2339.0" font-size="10.5"><tspan fill="#0B6563" font-weight="700">Jeremy's 2</tspan><tspan fill="#111111"> T-4192 building</tspan></text></a>
<a href="#tg-o-T-6050">
<rect x="478.9" y="2325.0" width="165.4" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#0B6563" stroke-width="1.6"/>
<text x="487.9" y="2339.0" font-size="10.5"><tspan fill="#0B6563" font-weight="700">Jeremy's 3</tspan><tspan fill="#111111"> T-6050 building</tspan></text></a>
<text x="652.3" y="2339.0" font-size="10.5" fill="#595959" font-weight="400">none free</text>
<rect x="136.0" y="2356.0" width="440.0" height="747.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="148.0" y="2374.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Python in the app and packages</text>
<g id="tg-o-T-4192">
<rect x="148.0" y="2382.0" width="204.0" height="709.0" rx="8" fill="#FFFFFF" stroke="#0B6563" stroke-width="2.2"/>
</g>
<text x="158.0" y="2399.0" font-size="12" fill="#111111" font-weight="700">T-4192 Python in the</text>
<text x="158.0" y="2414.0" font-size="12" fill="#111111" font-weight="700">app: smaller bundle…</text>
<foreignObject x="320.0" y="2383.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4192"></span></foreignObject>
<text x="158.0" y="2432.0" font-size="10" fill="#0B6563" font-weight="700" letter-spacing="0.2">0 open · IN HAND · JEREMY'S 2 ·</text>
<text x="158.0" y="2445.0" font-size="10" fill="#0B6563" font-weight="700" letter-spacing="0.2">BUILDING</text>
<text x="158.0" y="2459.0" font-size="9" fill="#595959" font-weight="700" letter-spacing="0.2">HOLDS THE FILES OF</text>
<a href="#tg-o-T-4193"><text x="261.0" y="2459.0" font-size="9" fill="#111111" font-weight="700" letter-spacing="0.2">T-4193</text></a>
<a href="#tg-o-T-5086"><text x="299.3" y="2459.0" font-size="9" fill="#111111" font-weight="700" letter-spacing="0.2">T-5086</text></a>
<rect x="360.0" y="2382.0" width="204.0" height="709.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="370.0" y="2399.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="370.0" y="2432.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">1 open task</text>
<rect x="584.0" y="2356.0" width="1420.0" height="747.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="596.0" y="2374.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">The editor and a person's own scripts</text>
<g id="tg-o-T-4184">
<rect x="596.0" y="2382.0" width="396.0" height="709.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="606.0" y="2399.0" font-size="12" fill="#111111" font-weight="700">T-4184 A person's own script becomes a Home Screen</text>
<text x="606.0" y="2414.0" font-size="12" fill="#111111" font-weight="700">widget</text>
<foreignObject x="960.0" y="2383.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4184"></span></foreignObject>
<text x="606.0" y="2432.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">13 open · FREE TO START</text>
<rect x="1000.0" y="2382.0" width="396.0" height="709.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="1010.0" y="2399.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="1010.0" y="2432.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">7 open tasks</text>
<g id="tg-o-T-4186">
<rect x="1404.0" y="2382.0" width="588.0" height="709.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1414.0" y="2399.0" font-size="12" fill="#111111" font-weight="700">T-4186 The editor completes code, shows errors and previews</text>
<foreignObject x="1960.0" y="2383.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4186"></span></foreignObject>
<text x="1414.0" y="2432.0" font-size="10" fill="#6E4E00" font-weight="700" letter-spacing="0.2">19 open · CAN'T START · HELD BY T-6446 · BUILDING +1</text>
<path d="M3834.0,258.0 C3834.0,443.0 3642.0,443.0 3642.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1038.0,1844.0 C1038.0,1945.0 654.0,1945.0 654.0,2045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M250.0,258.0 C250.0,443.0 250.0,443.0 250.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M442.0,258.0 C442.0,443.0 250.0,443.0 250.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M5114.0,704.0 C5114.0,763.0 5114.0,763.0 5114.0,821.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M5114.0,258.0 C5114.0,443.0 5114.0,443.0 5114.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M5114.0,258.0 C5114.0,485.0 5114.0,485.0 5114.0,711.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1634.0,1676.0 C1634.0,2340.5 1506.0,2340.5 1506.0,3004.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M442.0,342.0 C442.0,485.0 654.0,485.0 654.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,258.0 C4070.0,443.0 4070.0,443.0 4070.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1294.0,258.0 C1294.0,443.0 1294.0,443.0 1294.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1294.0,704.0 C1294.0,763.0 4070.0,763.0 4070.0,821.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,258.0 C4070.0,485.0 4070.0,485.0 4070.0,711.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,258.0 C4070.0,443.0 1294.0,443.0 1294.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1294.0,704.0 C1294.0,763.0 1294.0,763.0 1294.0,821.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,258.0 C4070.0,540.0 1294.0,540.0 1294.0,821.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M890.0,2719.0 C890.0,2862.0 698.0,2862.0 698.0,3004.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M654.0,342.0 C654.0,485.0 654.0,485.0 654.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1914.0,182.0 C1914.0,502.0 2150.0,502.0 2150.0,821.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,182.0 C4070.0,654.0 1294.0,654.0 1294.0,1125.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M3194.0,258.0 C3194.0,1152.0 1250.0,1152.0 1250.0,2045.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,258.0 C4070.0,443.0 2766.0,443.0 2766.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M3406.0,258.0 C3406.0,443.0 2766.0,443.0 2766.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1342.0,1470.0 C1382.0,1470.0 2634.0,666.0 2674.0,666.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M3406.0,342.0 C3406.0,485.0 2766.0,485.0 2766.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M250.0,1508.0 C250.0,1777.0 250.0,1777.0 250.0,2045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1914.0,182.0 C1914.0,502.0 2766.0,502.0 2766.0,821.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,182.0 C4070.0,654.0 2766.0,654.0 2766.0,1125.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M2554.0,342.0 C2554.0,1194.0 1250.0,1194.0 1250.0,2045.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M1914.0,182.0 C1914.0,1169.0 250.0,1169.0 250.0,2155.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M250.0,1508.0 C250.0,1832.0 250.0,1832.0 250.0,2155.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M3406.0,426.0 C3406.0,527.0 3406.0,527.0 3406.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M3194.0,342.0 C3194.0,1194.0 2250.0,1194.0 2250.0,2045.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M698.0,2719.0 C698.0,2862.0 698.0,2862.0 698.0,3004.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M3406.0,182.0 C3406.0,544.0 4070.0,544.0 4070.0,905.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1890.0,2887.0 C1890.0,2946.0 1506.0,2946.0 1506.0,3004.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M4070.0,982.0 C4070.0,999.0 4070.0,999.0 4070.0,1015.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1914.0,342.0 C1914.0,485.0 1914.0,485.0 1914.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1294.0,594.0 C1294.0,611.0 654.0,611.0 654.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M1294.0,594.0 C1294.0,611.0 1294.0,611.0 1294.0,627.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M534.0,1554.0 C574.0,1554.0 1162.0,666.0 1202.0,666.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-o-arr)"/>
<path d="M2038.0,1676.0 C2038.0,1861.0 1846.0,1861.0 1846.0,2045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M2038.0,1592.0 C2038.0,1819.0 1846.0,1819.0 1846.0,2045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<path d="M250.0,1676.0 C250.0,1861.0 250.0,1861.0 250.0,2045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-o-arr)"/>
<g id="tg-o-T-2987">
<rect x="158.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-2987</text>
<foreignObject x="312.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2987"></span></foreignObject>
<text x="169.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Turn on the approved Pro flags</text>
<text x="169.0" y="223.0" font-size="10" fill="#595959" font-weight="400">and themes</text>
<text x="169.0" y="239.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-o-T-2988">
<rect x="350.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="351.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-2988</text>
<foreignObject x="504.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2988"></span></foreignObject>
<text x="361.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Finish the editor theme picker on</text>
<text x="361.0" y="223.0" font-size="10" fill="#595959" font-weight="400">the Pro screen</text>
<text x="361.0" y="239.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-o-T-4688">
<rect x="158.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-4688</text>
<foreignObject x="312.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4688"></span></foreignObject>
<text x="169.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Build a Developer mode for</text>
<text x="169.0" y="307.0" font-size="10" fill="#595959" font-weight="400">testing Pro</text>
<text x="169.0" y="323.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-o-T-5050">
<rect x="350.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="351.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-5050</text>
<foreignObject x="504.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5050"></span></foreignObject>
<text x="361.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Send the Developer mode build for</text>
<text x="361.0" y="307.0" font-size="10" fill="#595959" font-weight="400">a phone check</text>
<text x="361.0" y="323.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-o-T-5631">
<rect x="158.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5631</text>
<foreignObject x="312.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5631"></span></foreignObject>
<text x="169.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Review the step 9 test fixes</text>
<text x="169.0" y="407.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
<text x="169.0" y="420.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-55 · T-6482</text>
<path d="M328.0,426.0 L342.0,412.0 L342.0,422.0 Q342.0,426.0 338.0,426.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-5742">
<rect x="350.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="351.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5742</text>
<foreignObject x="504.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5742"></span></foreignObject>
<text x="361.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Review the slow store check fix</text>
<text x="361.0" y="391.0" font-size="10" fill="#595959" font-weight="400">for tester widgets</text>
<text x="361.0" y="407.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-o-T-4865">
<rect x="158.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="159.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="169.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-4865</text>
<foreignObject x="312.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4865"></span></foreignObject>
<text x="169.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Check Developer mode on a phone</text>
<text x="169.0" y="491.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#411</text>
</g>
<g id="tg-o-T-2989">
<rect x="158.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="166.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-2989</text>
<foreignObject x="312.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2989"></span></foreignObject>
<text x="166.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Add the theme picker UI test for</text>
<text x="166.0" y="669.0" font-size="10" fill="#595959" font-weight="400">the freeze row</text>
<text x="166.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-2987"><text x="199.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-2987</text></a>
<a href="#tg-o-T-2988"><text x="235.7" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-2988</text></a>
</g>
<g id="tg-o-T-4622">
<rect x="562.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4622</text>
<foreignObject x="716.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4622"></span></foreignObject>
<text x="573.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Earthquakes example treats an</text>
<text x="573.0" y="223.0" font-size="10" fill="#595959" font-weight="400">oversized magnitude as unknown</text>
<text x="573.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4647">
<rect x="754.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="755.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="765.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4647</text>
<foreignObject x="908.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4647"></span></foreignObject>
<text x="765.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Say the date under Today on</text>
<text x="765.0" y="223.0" font-size="10" fill="#595959" font-weight="400">Countdown Medium</text>
<text x="765.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4835">
<rect x="562.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-4835</text>
<foreignObject x="716.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4835"></span></foreignObject>
<text x="573.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Show an all-day event on its own</text>
<text x="573.0" y="307.0" font-size="10" fill="#595959" font-weight="400">date after travel</text>
<text x="573.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-5011">
<rect x="754.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="755.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="765.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-5011</text>
<foreignObject x="908.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5011"></span></foreignObject>
<text x="765.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Test the settings save's failed</text>
<text x="765.0" y="307.0" font-size="10" fill="#595959" font-weight="400">flush and document it</text>
<text x="765.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-5708">
<rect x="562.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5708</text>
<foreignObject x="716.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5708"></span></foreignObject>
<text x="573.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Clear the add-to-home steps</text>
<text x="573.0" y="391.0" font-size="10" fill="#595959" font-weight="400">before TestFlight</text>
<text x="573.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-5896">
<rect x="754.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="755.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="765.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5896</text>
<foreignObject x="908.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5896"></span></foreignObject>
<text x="765.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Fix the failed MacBook job for</text>
<text x="765.0" y="391.0" font-size="10" fill="#595959" font-weight="400">PyWidgetTests</text>
<text x="765.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
<text x="765.0" y="420.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-281 · T-6482</text>
<path d="M924.0,426.0 L938.0,412.0 L938.0,422.0 Q938.0,426.0 934.0,426.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6502">
<rect x="562.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-6502</text>
<foreignObject x="716.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6502"></span></foreignObject>
<text x="573.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Open the right Habits copy from</text>
<text x="573.0" y="475.0" font-size="10" fill="#595959" font-weight="400">an older link</text>
<text x="573.0" y="491.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4468"><g id="tg-o-T-4904"><g id="tg-o-T-4905"><g id="tg-o-T-6381"><title>T-4468, T-4904, T-4905, T-6381</title>
<rect x="562.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="570.0" y="643.0" font-size="11" fill="#111111" font-weight="700">4 steps wait here</text>
<text x="570.0" y="657.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-4835"><text x="597.6" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4835</text></a>
<a href="#tg-o-T-5050"><text x="633.8" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5050</text></a>
<a href="#tg-o-T-6385"><text x="669.9" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6385</text></a>
<text x="570.0" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4468</text>
<text x="606.1" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4904</text>
<text x="642.2" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4905</text>
<text x="678.4" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6381</text>
</g></g></g></g>
<g id="tg-o-T-0479">
<rect x="966.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="967.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="977.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0479</text>
<foreignObject x="1120.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0479"></span></foreignObject>
<text x="977.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Check VoiceOver and text size on</text>
<text x="977.0" y="223.0" font-size="10" fill="#595959" font-weight="400">a real iPhone</text>
<text x="977.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#414</text>
</g>
<g id="tg-o-T-0894">
<rect x="966.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="967.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="977.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-0894</text>
<foreignObject x="1120.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0894"></span></foreignObject>
<text x="977.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Check the widget card at large</text>
<text x="977.0" y="307.0" font-size="10" fill="#595959" font-weight="400">text sizes</text>
<text x="977.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#414</text>
</g>
<g id="tg-o-T-4672">
<rect x="1202.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4672</text>
<foreignObject x="1356.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4672"></span></foreignObject>
<text x="1213.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Plan the 1.0 showcase premades</text>
<text x="1213.0" y="239.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-4713">
<rect x="1394.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4713</text>
<foreignObject x="1548.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4713"></span></foreignObject>
<text x="1405.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Add a star-history line to the</text>
<text x="1405.0" y="223.0" font-size="10" fill="#595959" font-weight="400">GitHub premade</text>
<text x="1405.0" y="239.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-4794">
<rect x="1586.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4794</text>
<foreignObject x="1740.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4794"></span></foreignObject>
<text x="1597.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Show background refresh on the</text>
<text x="1597.0" y="223.0" font-size="10" fill="#595959" font-weight="400">Pro screen only when built</text>
<text x="1597.0" y="239.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-4797">
<rect x="1202.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-4797</text>
<foreignObject x="1356.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4797"></span></foreignObject>
<text x="1213.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Name the Sky premade's almanac</text>
<text x="1213.0" y="307.0" font-size="10" fill="#595959" font-weight="400">source and its cost</text>
<text x="1213.0" y="323.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-4799">
<rect x="1394.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-4799</text>
<foreignObject x="1548.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4799"></span></foreignObject>
<text x="1405.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Correct two citations in the</text>
<text x="1405.0" y="307.0" font-size="10" fill="#595959" font-weight="400">showcase premades plan</text>
<text x="1405.0" y="323.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-5494">
<rect x="1586.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-5494</text>
<foreignObject x="1740.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5494"></span></foreignObject>
<text x="1597.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Give Day phases one way to fetch</text>
<text x="1597.0" y="307.0" font-size="10" fill="#595959" font-weight="400">train times</text>
<text x="1597.0" y="323.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-5495">
<rect x="1202.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5495</text>
<foreignObject x="1356.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5495"></span></foreignObject>
<text x="1213.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Make the Day phases Gallery claim</text>
<text x="1213.0" y="391.0" font-size="10" fill="#595959" font-weight="400">always true</text>
<text x="1213.0" y="407.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-5496">
<rect x="1394.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5496</text>
<foreignObject x="1548.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5496"></span></foreignObject>
<text x="1405.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Carry the Day phases refresh</text>
<text x="1405.0" y="391.0" font-size="10" fill="#595959" font-weight="400">hedges into s0 and s9</text>
<text x="1405.0" y="407.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-5497">
<rect x="1586.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5497</text>
<foreignObject x="1740.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5497"></span></foreignObject>
<text x="1597.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Note how train data can reach the</text>
<text x="1597.0" y="391.0" font-size="10" fill="#595959" font-weight="400">widget intact</text>
<text x="1597.0" y="407.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-5503">
<rect x="1202.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-5503</text>
<foreignObject x="1356.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5503"></span></foreignObject>
<text x="1213.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Make the run design let</text>
<text x="1213.0" y="475.0" font-size="10" fill="#595959" font-weight="400">Pro-tagged premades draw for…</text>
<text x="1213.0" y="491.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
<text x="1213.0" y="504.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-37 · T-6482</text>
<path d="M1372.0,510.0 L1386.0,496.0 L1386.0,506.0 Q1386.0,510.0 1382.0,510.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-5816">
<rect x="1394.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-5816</text>
<foreignObject x="1548.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5816"></span></foreignObject>
<text x="1405.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Give every premade and test</text>
<text x="1405.0" y="475.0" font-size="10" fill="#595959" font-weight="400">widget a refresh button</text>
<text x="1405.0" y="491.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-6058">
<rect x="1586.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-6058</text>
<foreignObject x="1740.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6058"></span></foreignObject>
<text x="1597.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Check a site address when the</text>
<text x="1597.0" y="475.0" font-size="10" fill="#595959" font-weight="400">Page saves</text>
<text x="1597.0" y="491.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-6385">
<rect x="1202.0" y="518.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="519.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="533.0" font-size="11" fill="#111111" font-weight="700">T-6385</text>
<foreignObject x="1356.0" y="518.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6385"></span></foreignObject>
<text x="1213.0" y="547.0" font-size="10" fill="#595959" font-weight="400">Add a dice and coin flip premade</text>
<text x="1213.0" y="575.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-4673"><g id="tg-o-T-4706"><g id="tg-o-T-4711"><g id="tg-o-T-6450"><title>T-4673, T-4706, T-4711, T-6450</title>
<rect x="1202.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1210.0" y="643.0" font-size="11" fill="#111111" font-weight="700">4 steps wait here</text>
<text x="1210.0" y="657.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-4556"><text x="1237.6" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
<a href="#tg-o-T-4672"><text x="1273.8" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4672</text></a>
<a href="#tg-o-T-6385"><text x="1309.9" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6385</text></a>
<a href="#tg-o-T-6408"><text x="1346.0" y="657.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6408</text></a>
<text x="1210.0" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4673 →</text>
<a href="#tg-o-T-4704"><text x="1253.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4704</text></a>
<a href="#tg-o-T-4712"><text x="1289.7" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4712</text></a>
<a href="#tg-o-T-4766"><text x="1325.9" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4766</text></a>
<text x="1210.0" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4706</text>
<text x="1246.1" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4711</text>
<text x="1282.2" y="698.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6450</text>
</g></g></g></g>
<g id="tg-o-T-4712"><g id="tg-o-T-4766"><title>T-4712, T-4766</title>
<rect x="1202.0" y="822.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1210.0" y="837.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1210.0" y="851.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-4556"><text x="1237.6" y="851.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
<a href="#tg-o-T-4673"><text x="1273.8" y="851.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4673</text></a>
<text x="1210.0" y="892.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4712</text>
<text x="1246.1" y="892.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4766</text>
</g></g>
<g id="tg-o-T-5434">
<rect x="1202.0" y="1126.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="1210.0" y="1141.0" font-size="11" fill="#111111" font-weight="700">T-5434</text>
<foreignObject x="1356.0" y="1126.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5434"></span></foreignObject>
<text x="1210.0" y="1155.0" font-size="10" fill="#595959" font-weight="400">Make a TV show ratings premade</text>
<text x="1210.0" y="1167.0" font-size="10" fill="#595959" font-weight="400">with its own Page</text>
<text x="1210.0" y="1183.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4478"><text x="1243.6" y="1183.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4478</text></a>
</g>
<g id="tg-o-T-5817">
<rect x="1822.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1830.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-5817</text>
<foreignObject x="1976.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5817"></span></foreignObject>
<text x="1830.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Start every Builder widget with a</text>
<text x="1830.0" y="223.0" font-size="10" fill="#595959" font-weight="400">refresh button</text>
</g>
<g id="tg-o-T-6081">
<rect x="1822.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1830.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-6081</text>
<foreignObject x="1976.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6081"></span></foreignObject>
<text x="1830.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Test a project's data and its</text>
<text x="1830.0" y="307.0" font-size="10" fill="#595959" font-weight="400">widget in the app</text>
</g>
<g id="tg-o-T-6323">
<rect x="1822.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="1830.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-6323</text>
<foreignObject x="1976.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6323"></span></foreignObject>
<text x="1830.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Show in the Builder where a script</text>
<text x="1830.0" y="669.0" font-size="10" fill="#595959" font-weight="400">runs</text>
<text x="1830.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-6081"><text x="1863.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6081</text></a>
</g>
<g id="tg-o-T-6422">
<rect x="2058.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="2066.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-6422</text>
<foreignObject x="2212.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6422"></span></foreignObject>
<text x="2066.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Settle whether install from a file</text>
<text x="2066.0" y="223.0" font-size="10" fill="#595959" font-weight="400">is in 1.0</text>
<text x="2066.0" y="239.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4192 · T-6482</text>
<path d="M2228.0,258.0 L2242.0,244.0 L2242.0,254.0 Q2242.0,258.0 2238.0,258.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-5083">
<rect x="2058.0" y="822.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2066.0" y="837.0" font-size="11" fill="#111111" font-weight="700">T-5083</text>
<foreignObject x="2212.0" y="822.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5083"></span></foreignObject>
<text x="2066.0" y="851.0" font-size="10" fill="#595959" font-weight="400">Put the Builder gallery question</text>
<text x="2066.0" y="863.0" font-size="10" fill="#595959" font-weight="400">for Apple to Investors</text>
<text x="2066.0" y="879.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4477"><text x="2099.6" y="879.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4477</text></a>
<a href="#tg-o-T-4670"><text x="2135.7" y="879.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4670</text></a>
<text x="2066.0" y="892.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-48 · T-6482</text>
<path d="M2228.0,898.0 L2242.0,884.0 L2242.0,894.0 Q2242.0,898.0 2238.0,898.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-0337">
<rect x="2270.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0337</text>
<foreignObject x="2424.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0337"></span></foreignObject>
<text x="2281.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Confirm the revenue memo's</text>
<text x="2281.0" y="223.0" font-size="10" fill="#595959" font-weight="400">facts from Apple pages</text>
<text x="2281.0" y="239.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2323.1" y="239.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="239.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="252.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-0556">
<rect x="2462.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0556</text>
<foreignObject x="2616.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0556"></span></foreignObject>
<text x="2473.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Take the app pictures that were</text>
<text x="2473.0" y="223.0" font-size="10" fill="#595959" font-weight="400">missing</text>
<text x="2473.0" y="239.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2515.1" y="239.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="239.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="252.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-0788">
<rect x="2270.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-0788</text>
<foreignObject x="2424.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0788"></span></foreignObject>
<text x="2281.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Do the final sweep of launch</text>
<text x="2281.0" y="307.0" font-size="10" fill="#595959" font-weight="400">posts and press kit</text>
<text x="2281.0" y="323.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2323.1" y="323.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="323.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="336.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-2943">
<rect x="2462.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-2943</text>
<foreignObject x="2616.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2943"></span></foreignObject>
<text x="2473.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Send up the gate build and</text>
<text x="2473.0" y="307.0" font-size="10" fill="#595959" font-weight="400">confirm it stays internal</text>
<text x="2473.0" y="323.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2515.1" y="323.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="323.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="336.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-3081">
<rect x="2270.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-3081</text>
<foreignObject x="2424.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3081"></span></foreignObject>
<text x="2281.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Add the Python frameworks'</text>
<text x="2281.0" y="391.0" font-size="10" fill="#595959" font-weight="400">debug symbols to test builds</text>
<text x="2281.0" y="407.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2323.1" y="407.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="407.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="420.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-5305">
<rect x="2462.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5305</text>
<foreignObject x="2616.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5305"></span></foreignObject>
<text x="2473.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Cancelled tap row and steady lock</text>
<text x="2473.0" y="391.0" font-size="10" fill="#595959" font-weight="400">wait clock</text>
<text x="2473.0" y="407.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2515.1" y="407.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="407.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="420.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-5952">
<rect x="2270.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-5952</text>
<foreignObject x="2424.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5952"></span></foreignObject>
<text x="2281.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Give the Projects screen one</text>
<text x="2281.0" y="475.0" font-size="10" fill="#595959" font-weight="400">background</text>
<text x="2281.0" y="491.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2323.1" y="491.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="491.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="504.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-6267">
<rect x="2462.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-6267</text>
<foreignObject x="2616.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6267"></span></foreignObject>
<text x="2473.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Tidy the tap clock tests and s7</text>
<text x="2473.0" y="475.0" font-size="10" fill="#595959" font-weight="400">row wording</text>
<text x="2473.0" y="491.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="2515.1" y="491.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="491.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="504.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-o-T-1216">
<rect x="2270.0" y="518.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="519.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2281.0" y="533.0" font-size="11" fill="#111111" font-weight="700">T-1216</text>
<foreignObject x="2424.0" y="518.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1216"></span></foreignObject>
<text x="2281.0" y="547.0" font-size="10" fill="#595959" font-weight="400">Ask Investors for App Store</text>
<text x="2281.0" y="559.0" font-size="10" fill="#595959" font-weight="400">Connect contact details</text>
<text x="2281.0" y="575.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#90</text>
</g>
<g id="tg-o-T-5658">
<rect x="2674.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2675.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2685.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-5658</text>
<foreignObject x="2828.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5658"></span></foreignObject>
<text x="2685.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Build the permissions test widget</text>
<text x="2685.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#413</text>
</g>
<g id="tg-o-T-5660">
<rect x="2866.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2867.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2877.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-5660</text>
<foreignObject x="3020.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5660"></span></foreignObject>
<text x="2877.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Build the Python in the widget</text>
<text x="2877.0" y="223.0" font-size="10" fill="#595959" font-weight="400">test widget</text>
<text x="2877.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-5661">
<rect x="2674.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2675.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2685.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-5661</text>
<foreignObject x="2828.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5661"></span></foreignObject>
<text x="2685.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Build the shipped libraries test</text>
<text x="2685.0" y="307.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2685.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#413</text>
</g>
<g id="tg-o-T-5665">
<rect x="2866.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2867.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2877.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-5665</text>
<foreignObject x="3020.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5665"></span></foreignObject>
<text x="2877.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Review the test widget list</text>
<text x="2877.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-6057">
<rect x="2674.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2675.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2685.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-6057</text>
<foreignObject x="2828.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6057"></span></foreignObject>
<text x="2685.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Run a test widget's checks in the</text>
<text x="2685.0" y="391.0" font-size="10" fill="#595959" font-weight="400">app itself</text>
<text x="2685.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-5659">
<rect x="2674.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2682.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-5659</text>
<foreignObject x="2828.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5659"></span></foreignObject>
<text x="2682.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Build the taps and buttons test</text>
<text x="2682.0" y="669.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2682.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4556"><text x="2715.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
<a href="#tg-o-T-4552"><text x="2751.7" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4552</text></a>
<a href="#tg-o-T-0678"><text x="2787.8" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0678</text></a>
<text x="2823.9" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1</text>
</g>
<g id="tg-o-T-5663">
<rect x="2674.0" y="822.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2682.0" y="837.0" font-size="11" fill="#111111" font-weight="700">T-5663</text>
<foreignObject x="2828.0" y="822.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5663"></span></foreignObject>
<text x="2682.0" y="851.0" font-size="10" fill="#595959" font-weight="400">Build the Builder edge cases test</text>
<text x="2682.0" y="863.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2682.0" y="879.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4477"><text x="2715.6" y="879.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4477</text></a>
</g>
<g id="tg-o-T-5664">
<rect x="2674.0" y="1126.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2682.0" y="1141.0" font-size="11" fill="#111111" font-weight="700">T-5664</text>
<foreignObject x="2828.0" y="1126.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5664"></span></foreignObject>
<text x="2682.0" y="1155.0" font-size="10" fill="#595959" font-weight="400">Build the Page and project test</text>
<text x="2682.0" y="1167.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2682.0" y="1183.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4478"><text x="2715.6" y="1183.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4478</text></a>
</g>
<g id="tg-o-T-0680">
<rect x="3102.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3110.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0680</text>
<foreignObject x="3256.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0680"></span></foreignObject>
<text x="3110.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Run the device test session for</text>
<text x="3110.0" y="223.0" font-size="10" fill="#595959" font-weight="400">the widget extension</text>
<text x="3110.0" y="239.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-59 · T-6482</text>
<path d="M3272.0,258.0 L3286.0,244.0 L3286.0,254.0 Q3286.0,258.0 3282.0,258.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-3107">
<rect x="3102.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3110.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-3107</text>
<foreignObject x="3256.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3107"></span></foreignObject>
<text x="3110.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Read the phones' real numbers</text>
<text x="3110.0" y="307.0" font-size="10" fill="#595959" font-weight="400">from the gate build</text>
<text x="3110.0" y="323.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-59 · T-6482</text>
<path d="M3272.0,342.0 L3286.0,328.0 L3286.0,338.0 Q3286.0,342.0 3282.0,342.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6080">
<rect x="3102.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3110.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-6080</text>
<foreignObject x="3256.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6080"></span></foreignObject>
<text x="3110.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Test the pinned virtualenv zipapp</text>
<text x="3110.0" y="391.0" font-size="10" fill="#595959" font-weight="400">in the real build sandbox</text>
<text x="3110.0" y="407.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-162 · T-6482</text>
<path d="M3272.0,426.0 L3286.0,412.0 L3286.0,422.0 Q3286.0,426.0 3282.0,426.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-4552">
<rect x="3314.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3315.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3325.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4552</text>
<foreignObject x="3468.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4552"></span></foreignObject>
<text x="3325.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Route a widget tap by its chosen</text>
<text x="3325.0" y="223.0" font-size="10" fill="#595959" font-weight="400">action</text>
<text x="3325.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#412</text>
</g>
<g id="tg-o-T-4557">
<rect x="3314.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3315.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3325.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-4557</text>
<foreignObject x="3468.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4557"></span></foreignObject>
<text x="3325.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Build the When tapped setting</text>
<text x="3325.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#412</text>
</g>
<g id="tg-o-T-5911">
<rect x="3314.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3315.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3325.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-5911</text>
<foreignObject x="3468.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5911"></span></foreignObject>
<text x="3325.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Move existing projects to the</text>
<text x="3325.0" y="391.0" font-size="10" fill="#595959" font-weight="400">format 2 manifest</text>
<text x="3325.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#412</text>
</g>
<g id="tg-o-T-5912">
<rect x="3314.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3322.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-5912</text>
<foreignObject x="3468.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5912"></span></foreignObject>
<text x="3322.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Give each project one ID, checked</text>
<text x="3322.0" y="669.0" font-size="10" fill="#595959" font-weight="400">at every listing</text>
<text x="3322.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-5911"><text x="3355.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5911</text></a>
</g>
<g id="tg-o-T-4840">
<rect x="3550.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4840</text>
<foreignObject x="3704.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4840"></span></foreignObject>
<text x="3558.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Read the sensor rows from the</text>
<text x="3558.0" y="223.0" font-size="10" fill="#595959" font-weight="400">gate build's export</text>
<text x="3558.0" y="239.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-59 · T-6482</text>
<path d="M3720.0,258.0 L3734.0,244.0 L3734.0,254.0 Q3734.0,258.0 3730.0,258.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-5462">
<rect x="3742.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3750.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-5462</text>
<foreignObject x="3896.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5462"></span></foreignObject>
<text x="3750.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Measure marketplace Python on a</text>
<text x="3750.0" y="223.0" font-size="10" fill="#595959" font-weight="400">real iPhone</text>
<text x="3750.0" y="239.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-21 · T-6482</text>
<path d="M3912.0,258.0 L3926.0,244.0 L3926.0,254.0 Q3926.0,258.0 3922.0,258.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-5546">
<rect x="3550.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-5546</text>
<foreignObject x="3704.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5546"></span></foreignObject>
<text x="3558.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Check the copied versions of</text>
<text x="3558.0" y="307.0" font-size="10" fill="#595959" font-weight="400">licence parts</text>
<text x="3558.0" y="323.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-213 · T-6482</text>
<path d="M3720.0,342.0 L3734.0,328.0 L3734.0,338.0 Q3734.0,342.0 3730.0,342.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6229">
<rect x="3742.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3750.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-6229</text>
<foreignObject x="3896.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6229"></span></foreignObject>
<text x="3750.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Prove the Motion crash test fails</text>
<text x="3750.0" y="307.0" font-size="10" fill="#595959" font-weight="400">without its fix</text>
<text x="3750.0" y="323.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4187 · T-6482</text>
<path d="M3912.0,342.0 L3926.0,328.0 L3926.0,338.0 Q3926.0,342.0 3922.0,342.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6325">
<rect x="3550.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-6325</text>
<foreignObject x="3704.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6325"></span></foreignObject>
<text x="3558.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Find why the net footprint test</text>
<text x="3558.0" y="391.0" font-size="10" fill="#595959" font-weight="400">fails every app merge</text>
<text x="3558.0" y="407.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-346 · T-6482</text>
<path d="M3720.0,426.0 L3734.0,412.0 L3734.0,422.0 Q3734.0,426.0 3730.0,426.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-0044">
<rect x="3550.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-0044</text>
<foreignObject x="3704.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0044"></span></foreignObject>
<text x="3558.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Test running marketplace Python</text>
<text x="3558.0" y="669.0" font-size="10" fill="#595959" font-weight="400">inside a web view</text>
<text x="3558.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-5462"><text x="3591.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5462</text></a>
<text x="3558.0" y="698.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-21 · T-6482</text>
<path d="M3720.0,704.0 L3734.0,690.0 L3734.0,700.0 Q3734.0,704.0 3730.0,704.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-4556">
<rect x="3978.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3979.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3989.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-4556</text>
<foreignObject x="4132.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4556"></span></foreignObject>
<text x="3989.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Draw buttons as links or intents</text>
<text x="3989.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4577">
<rect x="3978.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3979.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3989.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-4577</text>
<foreignObject x="4132.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4577"></span></foreignObject>
<text x="3989.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Keep a widget run safe when the</text>
<text x="3989.0" y="307.0" font-size="10" fill="#595959" font-weight="400">app is suspended</text>
<text x="3989.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4559">
<rect x="3978.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-4559</text>
<foreignObject x="4132.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4559"></span></foreignObject>
<text x="3986.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Check widget buttons on phones</text>
<text x="3986.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4556"><text x="4019.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
</g>
<g id="tg-o-T-4705">
<rect x="3978.0" y="712.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="727.0" font-size="11" fill="#111111" font-weight="700">T-4705</text>
<foreignObject x="4132.0" y="712.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4705"></span></foreignObject>
<text x="3986.0" y="741.0" font-size="10" fill="#595959" font-weight="400">Habit tracker gets a Done today</text>
<text x="3986.0" y="753.0" font-size="10" fill="#595959" font-weight="400">button</text>
<text x="3986.0" y="769.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4556"><text x="4019.6" y="769.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
</g>
<g id="tg-o-T-4704">
<rect x="3978.0" y="822.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="837.0" font-size="11" fill="#111111" font-weight="700">T-4704</text>
<foreignObject x="4132.0" y="822.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4704"></span></foreignObject>
<text x="3986.0" y="851.0" font-size="10" fill="#595959" font-weight="400">Add time and stop fields to a</text>
<text x="3986.0" y="863.0" font-size="10" fill="#595959" font-weight="400">premade's settings Page</text>
<text x="3986.0" y="879.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4673"><text x="4019.6" y="879.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4673</text></a>
</g>
<g id="tg-o-T-6084">
<rect x="3978.0" y="906.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="921.0" font-size="11" fill="#111111" font-weight="700">T-6084</text>
<foreignObject x="4132.0" y="906.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6084"></span></foreignObject>
<text x="3986.0" y="935.0" font-size="10" fill="#595959" font-weight="400">Make a widget's settings screen</text>
<text x="3986.0" y="947.0" font-size="10" fill="#595959" font-weight="400">its Page</text>
<text x="3986.0" y="963.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4476"><text x="4019.6" y="963.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4476</text></a>
</g>
<g id="tg-o-T-6108">
<rect x="3978.0" y="1016.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="1031.0" font-size="11" fill="#111111" font-weight="700">T-6108</text>
<foreignObject x="4132.0" y="1016.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6108"></span></foreignObject>
<text x="3986.0" y="1045.0" font-size="10" fill="#595959" font-weight="400">Let anyone get a Pro premade,</text>
<text x="3986.0" y="1057.0" font-size="10" fill="#595959" font-weight="400">edit it with Pro</text>
<text x="3986.0" y="1073.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-6084"><text x="4019.6" y="1073.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6084</text></a>
</g>
<g id="tg-o-T-0392">
<rect x="4214.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4215.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4225.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0392</text>
<foreignObject x="4368.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0392"></span></foreignObject>
<text x="4225.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Move test sources into fixture</text>
<text x="4225.0" y="223.0" font-size="10" fill="#595959" font-weight="400">files</text>
<text x="4225.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-0447">
<rect x="4406.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4407.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4417.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0447</text>
<foreignObject x="4560.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0447"></span></foreignObject>
<text x="4417.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Show native prompts when a</text>
<text x="4417.0" y="223.0" font-size="10" fill="#595959" font-weight="400">script asks the user</text>
<text x="4417.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-0518">
<rect x="4214.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4215.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4225.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-0518</text>
<foreignObject x="4368.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0518"></span></foreignObject>
<text x="4225.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Draw the idle console input bar</text>
<text x="4225.0" y="307.0" font-size="10" fill="#595959" font-weight="400">when ready</text>
<text x="4225.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-2629">
<rect x="4406.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4407.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4417.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-2629</text>
<foreignObject x="4560.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2629"></span></foreignObject>
<text x="4417.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Finish the prompt alert checks</text>
<text x="4417.0" y="307.0" font-size="10" fill="#595959" font-weight="400">once the suite is green</text>
<text x="4417.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-6159">
<rect x="4214.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4215.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4225.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-6159</text>
<foreignObject x="4368.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6159"></span></foreignObject>
<text x="4225.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Quiet two unused Restart tasks</text>
<text x="4225.0" y="391.0" font-size="10" fill="#595959" font-weight="400">in bridge tests</text>
<text x="4225.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-0046">
<rect x="4618.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0046</text>
<foreignObject x="4772.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0046"></span></foreignObject>
<text x="4629.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Read Apple pages to confirm 24</text>
<text x="4629.0" y="223.0" font-size="10" fill="#595959" font-weight="400">device API facts</text>
<text x="4629.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-0047">
<rect x="4810.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4811.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4821.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-0047</text>
<foreignObject x="4964.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0047"></span></foreignObject>
<text x="4821.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Add the privacy strings for</text>
<text x="4821.0" y="223.0" font-size="10" fill="#595959" font-weight="400">location and motion</text>
<text x="4821.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-0543">
<rect x="4618.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-0543</text>
<foreignObject x="4772.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0543"></span></foreignObject>
<text x="4629.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Add limits to notification</text>
<text x="4629.0" y="307.0" font-size="10" fill="#595959" font-weight="400">scheduling</text>
<text x="4629.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-0703">
<rect x="4810.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4811.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4821.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-0703</text>
<foreignObject x="4964.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0703"></span></foreignObject>
<text x="4821.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Read time zone data in the</text>
<text x="4821.0" y="307.0" font-size="10" fill="#595959" font-weight="400">extension on a phone</text>
<text x="4821.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-3554">
<rect x="4618.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-3554</text>
<foreignObject x="4772.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3554"></span></foreignObject>
<text x="4629.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Tidy the time reserve's edge</text>
<text x="4629.0" y="391.0" font-size="10" fill="#595959" font-weight="400">cases and docs</text>
<text x="4629.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4834">
<rect x="4810.0" y="350.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4811.1" y="351.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4821.0" y="365.0" font-size="11" fill="#111111" font-weight="700">T-4834</text>
<foreignObject x="4964.0" y="350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4834"></span></foreignObject>
<text x="4821.0" y="379.0" font-size="10" fill="#595959" font-weight="400">Cite the code that keeps no fix in</text>
<text x="4821.0" y="391.0" font-size="10" fill="#595959" font-weight="400">privacy sources</text>
<text x="4821.0" y="407.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-5850">
<rect x="4618.0" y="434.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="435.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="449.0" font-size="11" fill="#111111" font-weight="700">T-5850</text>
<foreignObject x="4772.0" y="434.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5850"></span></foreignObject>
<text x="4629.0" y="463.0" font-size="10" fill="#595959" font-weight="400">Second widget extension for</text>
<text x="4629.0" y="475.0" font-size="10" fill="#595959" font-weight="400">location widgets</text>
<text x="4629.0" y="491.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-3401">
<rect x="5022.0" y="182.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="5023.1" y="183.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="5033.0" y="197.0" font-size="11" fill="#111111" font-weight="700">T-3401</text>
<foreignObject x="5176.0" y="182.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3401"></span></foreignObject>
<text x="5033.0" y="211.0" font-size="10" fill="#595959" font-weight="400">Add a general web request call</text>
<text x="5033.0" y="223.0" font-size="10" fill="#595959" font-weight="400">and an OpenSSL check</text>
<text x="5033.0" y="239.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-3822">
<rect x="5022.0" y="266.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="5023.1" y="267.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="5033.0" y="281.0" font-size="11" fill="#111111" font-weight="700">T-3822</text>
<foreignObject x="5176.0" y="266.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3822"></span></foreignObject>
<text x="5033.0" y="295.0" font-size="10" fill="#595959" font-weight="400">Turn on the OpenSSL check in the</text>
<text x="5033.0" y="307.0" font-size="10" fill="#595959" font-weight="400">app build</text>
<text x="5033.0" y="323.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-o-T-4202">
<rect x="5022.0" y="628.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="5030.0" y="643.0" font-size="11" fill="#111111" font-weight="700">T-4202</text>
<foreignObject x="5176.0" y="628.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4202"></span></foreignObject>
<text x="5030.0" y="657.0" font-size="10" fill="#595959" font-weight="400">Strip OpenSSL from the app with</text>
<text x="5030.0" y="669.0" font-size="10" fill="#595959" font-weight="400">system https</text>
<text x="5030.0" y="685.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-3401"><text x="5063.6" y="685.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-3401</text></a>
</g>
<g id="tg-o-T-4203">
<rect x="5022.0" y="712.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="5030.0" y="727.0" font-size="11" fill="#111111" font-weight="700">T-4203</text>
<foreignObject x="5176.0" y="712.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4203"></span></foreignObject>
<text x="5030.0" y="741.0" font-size="10" fill="#595959" font-weight="400">Device test of every https host</text>
<text x="5030.0" y="753.0" font-size="10" fill="#595959" font-weight="400">we call</text>
<text x="5030.0" y="769.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-3401"><text x="5063.6" y="769.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-3401</text></a>
</g>
<g id="tg-o-T-3399">
<rect x="5022.0" y="822.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="5030.0" y="837.0" font-size="11" fill="#111111" font-weight="700">T-3399</text>
<foreignObject x="5176.0" y="822.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3399"></span></foreignObject>
<text x="5030.0" y="851.0" font-size="10" fill="#595959" font-weight="400">Add the Investors' encryption</text>
<text x="5030.0" y="863.0" font-size="10" fill="#595959" font-weight="400">answer to the app's settings</text>
<text x="5030.0" y="879.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4202"><text x="5063.6" y="879.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4202</text></a>
</g>
<g id="tg-o-T-5640">
<rect x="158.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="159.1" y="1433.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-5640</text>
<foreignObject x="312.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5640"></span></foreignObject>
<text x="169.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Animated test widgets that find</text>
<text x="169.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">the timer method's limits</text>
<text x="169.0" y="1489.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-o-T-6330">
<rect x="350.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="351.1" y="1433.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-6330</text>
<foreignObject x="504.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6330"></span></foreignObject>
<text x="361.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Smoother animation widgets with</text>
<text x="361.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">a frame-rate setting</text>
<text x="361.0" y="1489.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-o-T-6400">
<rect x="158.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="159.1" y="1517.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-6400</text>
<foreignObject x="312.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6400"></span></foreignObject>
<text x="169.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Fix the review findings on the</text>
<text x="169.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">animation shapes</text>
<text x="169.0" y="1573.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-o-T-6408">
<rect x="350.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="351.1" y="1517.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-6408</text>
<foreignObject x="504.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6408"></span></foreignObject>
<text x="361.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Find a general way to play</text>
<text x="361.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">tap-started animations once</text>
<text x="361.0" y="1573.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-o-T-6412">
<rect x="158.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="1601.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-6412</text>
<foreignObject x="312.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6412"></span></foreignObject>
<text x="169.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Play a widget animation once</text>
<text x="169.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">from a tap</text>
<text x="169.0" y="1657.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">MAIN 2 · BUILDING</text>
</g>
<g id="tg-o-T-6484">
<rect x="350.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="351.1" y="1601.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-6484</text>
<foreignObject x="504.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6484"></span></foreignObject>
<text x="361.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Test the one-shot still, result and</text>
<text x="361.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">stack choice</text>
<text x="361.0" y="1657.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-o-T-5662"><g id="tg-o-T-5829"><g id="tg-o-T-5831"><g id="tg-o-T-6483"><g id="tg-o-T-6506"><title>T-5662, T-5829, T-5831, T-6483, T-6506</title>
<rect x="158.0" y="2046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="166.0" y="2061.0" font-size="11" fill="#111111" font-weight="700">5 steps wait here</text>
<text x="166.0" y="2075.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-5640"><text x="193.6" y="2075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5640</text></a>
<a href="#tg-o-T-6412"><text x="229.8" y="2075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6412</text></a>
<text x="166.0" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5662</text>
<text x="202.1" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5829</text>
<text x="238.2" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5831</text>
<text x="274.4" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6483</text>
<text x="310.5" y="2116.0" font-size="8.5" fill="#595959" font-weight="600" letter-spacing="0.2">+1</text>
</g></g></g></g></g>
<g id="tg-o-T-5830">
<rect x="158.0" y="2156.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="166.0" y="2171.0" font-size="11" fill="#111111" font-weight="700">T-5830</text>
<foreignObject x="312.0" y="2156.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5830"></span></foreignObject>
<text x="166.0" y="2185.0" font-size="10" fill="#595959" font-weight="400">Pick animation frames or take</text>
<text x="166.0" y="2197.0" font-size="10" fill="#595959" font-weight="400">them from a video</text>
<text x="166.0" y="2213.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-4477"><text x="199.6" y="2213.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4477</text></a>
<a href="#tg-o-T-5640"><text x="235.7" y="2213.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5640</text></a>
</g>
<g id="tg-o-T-0245">
<rect x="562.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-0245</text>
<foreignObject x="716.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0245"></span></foreignObject>
<text x="570.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Cap the size of widget view trees</text>
</g>
<g id="tg-o-T-0590">
<rect x="754.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-0590</text>
<foreignObject x="908.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0590"></span></foreignObject>
<text x="762.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Test the widget extension's</text>
<text x="762.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">default widget choice</text>
</g>
<g id="tg-o-T-1181">
<rect x="946.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-1181</text>
<foreignObject x="1100.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1181"></span></foreignObject>
<text x="954.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Fix a held finding from the Pernille</text>
<text x="954.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">review</text>
</g>
<g id="tg-o-T-1284">
<rect x="562.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-1284</text>
<foreignObject x="716.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1284"></span></foreignObject>
<text x="570.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Test that unsafe links in tree</text>
<text x="570.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">views draw no link</text>
</g>
<g id="tg-o-T-1290">
<rect x="754.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-1290</text>
<foreignObject x="908.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1290"></span></foreignObject>
<text x="762.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Stop test runs rewriting</text>
<text x="762.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">time-based snapshot images</text>
</g>
<g id="tg-o-T-4590">
<rect x="946.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-4590</text>
<foreignObject x="1100.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4590"></span></foreignObject>
<text x="954.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Check widget sizes and label line</text>
<text x="954.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">breaks more strictly</text>
</g>
<g id="tg-o-T-5008">
<rect x="562.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-5008</text>
<foreignObject x="716.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5008"></span></foreignObject>
<text x="570.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Fold Cyrillic lookalikes before</text>
<text x="570.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">matching a widget token</text>
</g>
<g id="tg-o-T-5009">
<rect x="754.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-5009</text>
<foreignObject x="908.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5009"></span></foreignObject>
<text x="762.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Make the token test fail on a digit</text>
</g>
<g id="tg-o-T-5010">
<rect x="946.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-5010</text>
<foreignObject x="1100.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5010"></span></foreignObject>
<text x="954.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Give the live-text fixtures</text>
<text x="954.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">letters-only tokens</text>
</g>
<g id="tg-o-T-5020">
<rect x="562.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-5020</text>
<foreignObject x="716.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5020"></span></foreignObject>
<text x="570.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Test the first render's refusal of</text>
<text x="570.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">a run's stale time</text>
</g>
<g id="tg-o-T-5500">
<rect x="754.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-5500</text>
<foreignObject x="908.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5500"></span></foreignObject>
<text x="762.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Check every free premade's Home</text>
<text x="762.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">Screen colours</text>
<text x="762.0" y="1741.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-33 · T-6482</text>
<path d="M924.0,1760.0 L938.0,1746.0 L938.0,1756.0 Q938.0,1760.0 934.0,1760.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-5656">
<rect x="946.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-5656</text>
<foreignObject x="1100.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5656"></span></foreignObject>
<text x="954.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Review the let-go widget pass fix</text>
</g>
<g id="tg-o-T-6122">
<rect x="562.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-6122</text>
<foreignObject x="716.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6122"></span></foreignObject>
<text x="570.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Re-shoot the Toggle gallery pair</text>
<text x="570.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">after the dimmer track</text>
</g>
<g id="tg-o-T-6153">
<rect x="754.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-6153</text>
<foreignObject x="908.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6153"></span></foreignObject>
<text x="762.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Fix two Button fault checks that</text>
<text x="762.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">miss the code</text>
</g>
<g id="tg-o-T-6240">
<rect x="946.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-6240</text>
<foreignObject x="1100.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6240"></span></foreignObject>
<text x="954.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Decide the Tinted Toggle's on-off</text>
<text x="954.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">track contrast</text>
</g>
<g id="tg-o-T-1011">
<rect x="562.0" y="2046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2061.0" font-size="11" fill="#111111" font-weight="700">T-1011</text>
<foreignObject x="716.0" y="2046.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1011"></span></foreignObject>
<text x="570.0" y="2075.0" font-size="10" fill="#595959" font-weight="400">Make the Toggle widget test</text>
<text x="570.0" y="2087.0" font-size="10" fill="#595959" font-weight="400">actually check something</text>
<text x="570.0" y="2103.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-6240"><text x="603.6" y="2103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6240</text></a>
</g>
<g id="tg-o-T-0678">
<rect x="1158.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-0678</text>
<foreignObject x="1312.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0678"></span></foreignObject>
<text x="1166.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Run the refresh button inside the</text>
<text x="1166.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">widget extension</text>
</g>
<g id="tg-o-T-0793">
<rect x="1350.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-0793</text>
<foreignObject x="1504.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0793"></span></foreignObject>
<text x="1358.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Add background refresh for</text>
<text x="1358.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">widgets in version 1.0</text>
</g>
<g id="tg-o-T-0956">
<rect x="1542.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-0956</text>
<foreignObject x="1696.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0956"></span></foreignObject>
<text x="1550.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Replay the widget tests with the</text>
<text x="1550.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">shipped Python layout</text>
</g>
<g id="tg-o-T-1033">
<rect x="1158.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-1033</text>
<foreignObject x="1312.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1033"></span></foreignObject>
<text x="1166.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Rewrite four stale tests after</text>
<text x="1166.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">the lock fix</text>
</g>
<g id="tg-o-T-1882">
<rect x="1350.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-1882</text>
<foreignObject x="1504.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1882"></span></foreignObject>
<text x="1358.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Count a fetch as good when the</text>
<text x="1358.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">data arrived</text>
</g>
<g id="tg-o-T-2021">
<rect x="1542.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-2021</text>
<foreignObject x="1696.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2021"></span></foreignObject>
<text x="1550.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Measure the widget time budget</text>
<text x="1550.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">before setting it</text>
</g>
<g id="tg-o-T-2912">
<rect x="1158.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-2912</text>
<foreignObject x="1312.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2912"></span></foreignObject>
<text x="1166.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Two small follow-ups from the</text>
<text x="1166.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">refresh-ask review</text>
</g>
<g id="tg-o-T-2938">
<rect x="1350.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-2938</text>
<foreignObject x="1504.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2938"></span></foreignObject>
<text x="1358.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Review the shared wait for the</text>
<text x="1358.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">widget burst</text>
</g>
<g id="tg-o-T-4280">
<rect x="1542.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-4280</text>
<foreignObject x="1696.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4280"></span></foreignObject>
<text x="1550.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Run each widget in the widget or</text>
<text x="1550.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">app by size</text>
</g>
<g id="tg-o-T-4433">
<rect x="1158.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-4433</text>
<foreignObject x="1312.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4433"></span></foreignObject>
<text x="1166.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Confirm the Lock Screen refresh</text>
<text x="1166.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">tap first</text>
</g>
<g id="tg-o-T-4435">
<rect x="1350.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-4435</text>
<foreignObject x="1504.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4435"></span></foreignObject>
<text x="1358.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Draw the wrapped refresh glyph</text>
<text x="1358.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">on both runtimes</text>
</g>
<g id="tg-o-T-4494">
<rect x="1542.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-4494</text>
<foreignObject x="1696.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4494"></span></foreignObject>
<text x="1550.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Prove widgets move to the app by</text>
<text x="1550.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">size</text>
</g>
<g id="tg-o-T-4632">
<rect x="1158.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-4632</text>
<foreignObject x="1312.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4632"></span></foreignObject>
<text x="1166.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Decide how many slow runs move a</text>
<text x="1166.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">widget</text>
</g>
<g id="tg-o-T-4836">
<rect x="1350.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-4836</text>
<foreignObject x="1504.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4836"></span></foreignObject>
<text x="1358.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Stop asking people to edit a file</text>
<text x="1358.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">they cannot make</text>
</g>
<g id="tg-o-T-5275">
<rect x="1542.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-5275</text>
<foreignObject x="1696.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5275"></span></foreignObject>
<text x="1550.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Have Maren review the send-time</text>
<text x="1550.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">console sentence</text>
</g>
<g id="tg-o-T-5276">
<rect x="1158.0" y="1852.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1867.0" font-size="11" fill="#111111" font-weight="700">T-5276</text>
<foreignObject x="1312.0" y="1852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5276"></span></foreignObject>
<text x="1166.0" y="1881.0" font-size="10" fill="#595959" font-weight="400">Warm the send scan and pass its</text>
<text x="1166.0" y="1893.0" font-size="10" fill="#595959" font-weight="400">whole text</text>
</g>
<g id="tg-o-T-5843">
<rect x="1350.0" y="1852.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="1867.0" font-size="11" fill="#111111" font-weight="700">T-5843</text>
<foreignObject x="1504.0" y="1852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5843"></span></foreignObject>
<text x="1358.0" y="1881.0" font-size="10" fill="#595959" font-weight="400">End the widget process only after</text>
<text x="1358.0" y="1893.0" font-size="10" fill="#595959" font-weight="400">widgets draw</text>
</g>
<g id="tg-o-T-5957">
<rect x="1542.0" y="1852.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="1867.0" font-size="11" fill="#111111" font-weight="700">T-5957</text>
<foreignObject x="1696.0" y="1852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5957"></span></foreignObject>
<text x="1550.0" y="1881.0" font-size="10" fill="#595959" font-weight="400">Decide two open background</text>
<text x="1550.0" y="1893.0" font-size="10" fill="#595959" font-weight="400">refresh questions</text>
</g>
<g id="tg-o-T-6112">
<rect x="1158.0" y="1936.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="1951.0" font-size="11" fill="#111111" font-weight="700">T-6112</text>
<foreignObject x="1312.0" y="1936.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6112"></span></foreignObject>
<text x="1166.0" y="1965.0" font-size="10" fill="#595959" font-weight="400">Settle the four Lows of the stuck</text>
<text x="1166.0" y="1977.0" font-size="10" fill="#595959" font-weight="400">marker review</text>
</g>
<g id="tg-o-T-5522"><g id="tg-o-T-5820"><title>T-5522, T-5820</title>
<rect x="1158.0" y="2046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1166.0" y="2061.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1166.0" y="2075.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-0680"><text x="1193.6" y="2075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0680</text></a>
<a href="#tg-o-T-2943"><text x="1229.8" y="2075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-2943</text></a>
<text x="1166.0" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5522</text>
<text x="1202.1" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5820</text>
</g></g>
<g id="tg-o-T-1766">
<rect x="1754.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-1766</text>
<foreignObject x="1908.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1766"></span></foreignObject>
<text x="1762.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Document the forging risk in the</text>
<text x="1762.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">widget runtime header</text>
</g>
<g id="tg-o-T-2232">
<rect x="1946.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-2232</text>
<foreignObject x="2100.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2232"></span></foreignObject>
<text x="1954.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Make the peak memory figure</text>
<text x="1954.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">mean one thing</text>
</g>
<g id="tg-o-T-3291">
<rect x="1754.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-3291</text>
<foreignObject x="1908.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3291"></span></foreignObject>
<text x="1762.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Mark failed widgets with the red</text>
<text x="1762.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">badge</text>
</g>
<g id="tg-o-T-5273">
<rect x="1946.0" y="1516.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="1531.0" font-size="11" fill="#111111" font-weight="700">T-5273</text>
<foreignObject x="2100.0" y="1516.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5273"></span></foreignObject>
<text x="1954.0" y="1545.0" font-size="10" fill="#595959" font-weight="400">Show the file changed note when</text>
<text x="1954.0" y="1557.0" font-size="10" fill="#595959" font-weight="400">the run's text differs</text>
</g>
<g id="tg-o-T-5438">
<rect x="1754.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-5438</text>
<foreignObject x="1908.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5438"></span></foreignObject>
<text x="1762.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Show recent runs and update</text>
<text x="1762.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">steps on failing widgets</text>
</g>
<g id="tg-o-T-5481">
<rect x="1946.0" y="1600.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="1615.0" font-size="11" fill="#111111" font-weight="700">T-5481</text>
<foreignObject x="2100.0" y="1600.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5481"></span></foreignObject>
<text x="1954.0" y="1629.0" font-size="10" fill="#595959" font-weight="400">Open the file a failing widget card</text>
<text x="1954.0" y="1641.0" font-size="10" fill="#595959" font-weight="400">names</text>
</g>
<g id="tg-o-T-5482">
<rect x="1754.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-5482</text>
<foreignObject x="1908.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5482"></span></foreignObject>
<text x="1762.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Redraw a widget when its run</text>
<text x="1762.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">starts failing</text>
</g>
<g id="tg-o-T-5851">
<rect x="1946.0" y="1684.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="1699.0" font-size="11" fill="#111111" font-weight="700">T-5851</text>
<foreignObject x="2100.0" y="1684.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5851"></span></foreignObject>
<text x="1954.0" y="1713.0" font-size="10" fill="#595959" font-weight="400">Close the three Lows from the</text>
<text x="1954.0" y="1725.0" font-size="10" fill="#595959" font-weight="400">forged-expiry review</text>
</g>
<g id="tg-o-T-5855">
<rect x="1754.0" y="1768.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="1783.0" font-size="11" fill="#111111" font-weight="700">T-5855</text>
<foreignObject x="1908.0" y="1768.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5855"></span></foreignObject>
<text x="1762.0" y="1797.0" font-size="10" fill="#595959" font-weight="400">Pin the lift card's button and</text>
<text x="1762.0" y="1809.0" font-size="10" fill="#595959" font-weight="400">word its refusal</text>
</g>
<g id="tg-o-T-6458"><g id="tg-o-T-6459"><title>T-6458, T-6459</title>
<rect x="1754.0" y="2046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1762.0" y="2061.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1762.0" y="2075.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-5273"><text x="1789.6" y="2075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5273</text></a>
<a href="#tg-o-T-5481"><text x="1825.8" y="2075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5481</text></a>
<text x="1762.0" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6458</text>
<text x="1798.1" y="2116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6459</text>
</g></g>
<g id="tg-o-T-4638">
<rect x="2158.0" y="1432.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="2166.0" y="1447.0" font-size="11" fill="#111111" font-weight="700">T-4638</text>
<foreignObject x="2312.0" y="1432.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4638"></span></foreignObject>
<text x="2166.0" y="1461.0" font-size="10" fill="#595959" font-weight="400">Time the script-widget tap's file</text>
<text x="2166.0" y="1473.0" font-size="10" fill="#595959" font-weight="400">scan on a large library</text>
</g>
<g id="tg-o-T-5978">
<rect x="2158.0" y="2046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2166.0" y="2061.0" font-size="11" fill="#111111" font-weight="700">T-5978</text>
<foreignObject x="2312.0" y="2046.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5978"></span></foreignObject>
<text x="2166.0" y="2075.0" font-size="10" fill="#595959" font-weight="400">Send a tap outside launcher app</text>
<text x="2166.0" y="2087.0" font-size="10" fill="#595959" font-weight="400">boxes to Launcher Apps</text>
<text x="2166.0" y="2103.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-o-T-3107"><text x="2199.6" y="2103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-3107</text></a>
</g>
<g id="tg-o-T-5086">
<rect x="370.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="371.1" y="2476.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="381.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-5086</text>
<foreignObject x="524.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5086"></span></foreignObject>
<text x="381.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Clear cibuildwheel's last offline</text>
<text x="381.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">build blockers</text>
<text x="381.0" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-4192"><text x="423.1" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="459.2" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="381.0" y="2545.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
<path d="M540.0,2551.0 L554.0,2537.0 L554.0,2547.0 Q554.0,2551.0 550.0,2551.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-0510">
<rect x="606.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-0510</text>
<foreignObject x="760.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0510"></span></foreignObject>
<text x="614.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Save widget scripts where</text>
<text x="614.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">Shortcuts expects them</text>
</g>
<g id="tg-o-T-0790">
<rect x="798.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-0790</text>
<foreignObject x="952.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0790"></span></foreignObject>
<text x="806.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">List saved scripts in the</text>
<text x="806.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">Shortcuts run picker</text>
</g>
<g id="tg-o-T-0866">
<rect x="606.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-0866</text>
<foreignObject x="760.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0866"></span></foreignObject>
<text x="614.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Tell people when a sibling file</text>
<text x="614.0" y="2600.0" font-size="10" fill="#595959" font-weight="400">leaves widgets stale</text>
</g>
<g id="tg-o-T-0893">
<rect x="798.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-0893</text>
<foreignObject x="952.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0893"></span></foreignObject>
<text x="806.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Fix three small widget card faults</text>
</g>
<g id="tg-o-T-4588">
<rect x="606.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-4588</text>
<foreignObject x="760.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4588"></span></foreignObject>
<text x="614.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Hold the New widget id in the</text>
<text x="614.0" y="2684.0" font-size="10" fill="#595959" font-weight="400">widget library too</text>
</g>
<g id="tg-o-T-4654">
<rect x="798.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-4654</text>
<foreignObject x="952.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4654"></span></foreignObject>
<text x="806.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Say true things when a Shortcut's</text>
<text x="806.0" y="2684.0" font-size="10" fill="#595959" font-weight="400">premade is held back</text>
</g>
<g id="tg-o-T-4893">
<rect x="606.0" y="2727.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="2742.0" font-size="11" fill="#111111" font-weight="700">T-4893</text>
<foreignObject x="760.0" y="2727.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4893"></span></foreignObject>
<text x="614.0" y="2756.0" font-size="10" fill="#595959" font-weight="400">Count the Shortcut's Pro check</text>
<text x="614.0" y="2768.0" font-size="10" fill="#595959" font-weight="400">against its run time</text>
</g>
<g id="tg-o-T-5310">
<rect x="798.0" y="2727.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="2742.0" font-size="11" fill="#111111" font-weight="700">T-5310</text>
<foreignObject x="952.0" y="2727.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5310"></span></foreignObject>
<text x="806.0" y="2756.0" font-size="10" fill="#595959" font-weight="400">Keep the recipe drawings honestly</text>
</g>
<g id="tg-o-T-5634">
<rect x="606.0" y="2811.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="2826.0" font-size="11" fill="#111111" font-weight="700">T-5634</text>
<foreignObject x="760.0" y="2811.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5634"></span></foreignObject>
<text x="614.0" y="2840.0" font-size="10" fill="#595959" font-weight="400">Retry a refused widget send at</text>
<text x="614.0" y="2852.0" font-size="10" fill="#595959" font-weight="400">the project boundary</text>
</g>
<g id="tg-o-T-5684">
<rect x="798.0" y="2811.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="2826.0" font-size="11" fill="#111111" font-weight="700">T-5684</text>
<foreignObject x="952.0" y="2811.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5684"></span></foreignObject>
<text x="806.0" y="2840.0" font-size="10" fill="#595959" font-weight="400">Review the import main warning</text>
<text x="806.0" y="2852.0" font-size="10" fill="#595959" font-weight="400">in the console</text>
</g>
<g id="tg-o-T-5930">
<rect x="606.0" y="2895.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="2910.0" font-size="11" fill="#111111" font-weight="700">T-5930</text>
<foreignObject x="760.0" y="2895.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5930"></span></foreignObject>
<text x="614.0" y="2924.0" font-size="10" fill="#595959" font-weight="400">Fix the failed MacBook job for</text>
<text x="614.0" y="2936.0" font-size="10" fill="#595959" font-weight="400">AcknowledgementsUITests</text>
<text x="614.0" y="2952.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-281 · T-6482</text>
<path d="M776.0,2971.0 L790.0,2957.0 L790.0,2967.0 Q790.0,2971.0 786.0,2971.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-4894"><g id="tg-o-T-6032"><title>T-4894, T-6032</title>
<rect x="606.0" y="3005.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="614.0" y="3020.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="614.0" y="3034.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-4588"><text x="641.6" y="3034.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4588</text></a>
<a href="#tg-o-T-4654"><text x="677.8" y="3034.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4654</text></a>
<text x="614.0" y="3075.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4894</text>
<text x="650.1" y="3075.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6032</text>
</g></g>
<g id="tg-o-T-6446">
<rect x="1010.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#0B6563" stroke-width="2.2"/>
<rect x="1011.1" y="2476.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1021.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-6446</text>
<foreignObject x="1164.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6446"></span></foreignObject>
<text x="1021.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Free the old key row after a look</text>
<text x="1021.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">change</text>
<text x="1021.0" y="2532.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1 · BUILDING</text>
<text x="1021.0" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">HOLDS</text>
<a href="#tg-o-T-0192"><text x="1054.6" y="2545.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0192</text></a>
<a href="#tg-o-T-0389"><text x="1090.7" y="2545.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0389</text></a>
<a href="#tg-o-T-0588"><text x="1126.8" y="2545.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0588</text></a>
<text x="1163.0" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+16</text>
<path d="M1180.0,2551.0 L1194.0,2537.0 L1194.0,2547.0 Q1194.0,2551.0 1190.0,2551.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6501">
<rect x="1202.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="1203.1" y="2476.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-6501</text>
<foreignObject x="1356.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6501"></span></foreignObject>
<text x="1213.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Picture the key row as a plain</text>
<text x="1213.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">view</text>
<text x="1213.0" y="2532.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">EVAN'S 1 · BUILDING</text>
<text x="1213.0" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">HOLDS</text>
<a href="#tg-o-T-0192"><text x="1246.6" y="2545.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0192</text></a>
<a href="#tg-o-T-0389"><text x="1282.7" y="2545.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0389</text></a>
<a href="#tg-o-T-0588"><text x="1318.8" y="2545.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0588</text></a>
<text x="1355.0" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+14</text>
<path d="M1372.0,2551.0 L1386.0,2537.0 L1386.0,2547.0 Q1386.0,2551.0 1382.0,2551.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6442">
<rect x="1010.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1018.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-6442</text>
<foreignObject x="1164.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6442"></span></foreignObject>
<text x="1018.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Stop listing a moved widget at</text>
<text x="1018.0" y="2600.0" font-size="10" fill="#595959" font-weight="400">another project's folder</text>
<text x="1018.0" y="2616.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4192 · T-6482</text>
<path d="M1180.0,2635.0 L1194.0,2621.0 L1194.0,2631.0 Q1194.0,2635.0 1190.0,2635.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6542">
<rect x="1202.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1210.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-6542</text>
<foreignObject x="1356.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6542"></span></foreignObject>
<text x="1210.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Find a moved orphan's folder by</text>
<text x="1210.0" y="2600.0" font-size="10" fill="#595959" font-weight="400">its id first</text>
<text x="1210.0" y="2616.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4192 · T-6482</text>
<path d="M1372.0,2635.0 L1386.0,2621.0 L1386.0,2631.0 Q1386.0,2635.0 1382.0,2635.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6315">
<rect x="1010.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1011.1" y="2644.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1021.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-6315</text>
<foreignObject x="1164.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6315"></span></foreignObject>
<text x="1021.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Tidy the editor look after the</text>
<text x="1021.0" y="2684.0" font-size="10" fill="#595959" font-weight="400">Swiss fixes</text>
<text x="1021.0" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1063.1" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1099.2" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1021.0" y="2713.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<path d="M1180.0,2719.0 L1194.0,2705.0 L1194.0,2715.0 Q1194.0,2719.0 1190.0,2719.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6338">
<rect x="1202.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1203.1" y="2644.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1213.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-6338</text>
<foreignObject x="1356.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6338"></span></foreignObject>
<text x="1213.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Test the editor look change</text>
<text x="1213.0" y="2684.0" font-size="10" fill="#595959" font-weight="400">through SwiftUI</text>
<text x="1213.0" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1255.1" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1291.2" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1213.0" y="2713.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<path d="M1372.0,2719.0 L1386.0,2705.0 L1386.0,2715.0 Q1386.0,2719.0 1382.0,2719.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-6236">
<rect x="1010.0" y="2727.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1011.1" y="2728.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="1021.0" y="2742.0" font-size="11" fill="#111111" font-weight="700">T-6236</text>
<foreignObject x="1164.0" y="2727.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6236"></span></foreignObject>
<text x="1021.0" y="2756.0" font-size="10" fill="#595959" font-weight="400">Fix the Swiss review's findings</text>
<text x="1021.0" y="2784.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#405</text>
<text x="1021.0" y="2797.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-339 · T-6482</text>
<path d="M1180.0,2803.0 L1194.0,2789.0 L1194.0,2799.0 Q1194.0,2803.0 1190.0,2803.0 z" fill="#111111"/>
</g>
<g id="tg-o-T-0192">
<rect x="1414.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="2476.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-0192</text>
<foreignObject x="1568.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0192"></span></foreignObject>
<text x="1425.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Add the editor preview pane</text>
<text x="1425.0" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1467.1" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="2545.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-0389">
<rect x="1606.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="2476.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-0389</text>
<foreignObject x="1760.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0389"></span></foreignObject>
<text x="1617.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Show a folded traceback with</text>
<text x="1617.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">tappable frames</text>
<text x="1617.0" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1659.1" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="2545.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-0588">
<rect x="1798.0" y="2475.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="2476.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="2490.0" font-size="11" fill="#111111" font-weight="700">T-0588</text>
<foreignObject x="1952.0" y="2475.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0588"></span></foreignObject>
<text x="1809.0" y="2504.0" font-size="10" fill="#595959" font-weight="400">Test the on-screen keyboard's</text>
<text x="1809.0" y="2516.0" font-size="10" fill="#595959" font-weight="400">delete key</text>
<text x="1809.0" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1851.1" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="2532.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="2545.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="2545.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-0630">
<rect x="1414.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="2560.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-0630</text>
<foreignObject x="1568.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0630"></span></foreignObject>
<text x="1425.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Add alternates to the quote key in</text>
<text x="1425.0" y="2600.0" font-size="10" fill="#595959" font-weight="400">the key row</text>
<text x="1425.0" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1467.1" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="2629.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="2629.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-0635">
<rect x="1606.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="2560.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-0635</text>
<foreignObject x="1760.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0635"></span></foreignObject>
<text x="1617.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Tint editor search matches</text>
<text x="1617.0" y="2600.0" font-size="10" fill="#595959" font-weight="400">amber</text>
<text x="1617.0" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1659.1" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="2629.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="2629.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-0863">
<rect x="1798.0" y="2559.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="2560.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="2574.0" font-size="11" fill="#111111" font-weight="700">T-0863</text>
<foreignObject x="1952.0" y="2559.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0863"></span></foreignObject>
<text x="1809.0" y="2588.0" font-size="10" fill="#595959" font-weight="400">Fix a 2,000-line file picture test</text>
<text x="1809.0" y="2600.0" font-size="10" fill="#595959" font-weight="400">failing palette check</text>
<text x="1809.0" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1851.1" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="2616.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="2629.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="2629.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-4257">
<rect x="1414.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="2644.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-4257</text>
<foreignObject x="1568.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4257"></span></foreignObject>
<text x="1425.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Show problem words beside the</text>
<text x="1425.0" y="2684.0" font-size="10" fill="#595959" font-weight="400">marked line</text>
<text x="1425.0" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1467.1" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="2713.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="2713.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-4290">
<rect x="1606.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="2644.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-4290</text>
<foreignObject x="1760.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4290"></span></foreignObject>
<text x="1617.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Measure the list text inset per</text>
<text x="1617.0" y="2684.0" font-size="10" fill="#595959" font-weight="400">size</text>
<text x="1617.0" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1659.1" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="2713.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="2713.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-4291">
<rect x="1798.0" y="2643.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="2644.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="2658.0" font-size="11" fill="#111111" font-weight="700">T-4291</text>
<foreignObject x="1952.0" y="2643.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4291"></span></foreignObject>
<text x="1809.0" y="2672.0" font-size="10" fill="#595959" font-weight="400">Prove AX rows grow to fit</text>
<text x="1809.0" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1851.1" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="2700.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="2713.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="2713.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-4592">
<rect x="1414.0" y="2727.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="2728.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="2742.0" font-size="11" fill="#111111" font-weight="700">T-4592</text>
<foreignObject x="1568.0" y="2727.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4592"></span></foreignObject>
<text x="1425.0" y="2756.0" font-size="10" fill="#595959" font-weight="400">Fix two stale comments about</text>
<text x="1425.0" y="2768.0" font-size="10" fill="#595959" font-weight="400">the editor bench appearance</text>
<text x="1425.0" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1467.1" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="2797.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="2797.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-5093">
<rect x="1606.0" y="2727.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="2728.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="2742.0" font-size="11" fill="#111111" font-weight="700">T-5093</text>
<foreignObject x="1760.0" y="2727.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5093"></span></foreignObject>
<text x="1617.0" y="2756.0" font-size="10" fill="#595959" font-weight="400">Tap a wrapped long word at the</text>
<text x="1617.0" y="2768.0" font-size="10" fill="#595959" font-weight="400">largest text</text>
<text x="1617.0" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1659.1" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="2797.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="2797.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-5326">
<rect x="1798.0" y="2727.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="2728.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="2742.0" font-size="11" fill="#111111" font-weight="700">T-5326</text>
<foreignObject x="1952.0" y="2727.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5326"></span></foreignObject>
<text x="1809.0" y="2756.0" font-size="10" fill="#595959" font-weight="400">Clamp the restored editor scroll</text>
<text x="1809.0" y="2768.0" font-size="10" fill="#595959" font-weight="400">and record failure reasons</text>
<text x="1809.0" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1851.1" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="2784.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="2797.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="2797.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-5806">
<rect x="1414.0" y="2811.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="2812.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="2826.0" font-size="11" fill="#111111" font-weight="700">T-5806</text>
<foreignObject x="1568.0" y="2811.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5806"></span></foreignObject>
<text x="1425.0" y="2840.0" font-size="10" fill="#595959" font-weight="400">Close the editor warnings and</text>
<text x="1425.0" y="2852.0" font-size="10" fill="#595959" font-weight="400">stub gaps</text>
<text x="1425.0" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1467.1" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="2881.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="2881.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-5827">
<rect x="1606.0" y="2811.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="2812.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="2826.0" font-size="11" fill="#111111" font-weight="700">T-5827</text>
<foreignObject x="1760.0" y="2811.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5827"></span></foreignObject>
<text x="1617.0" y="2840.0" font-size="10" fill="#595959" font-weight="400">Keep the problem lens out of the</text>
<text x="1617.0" y="2852.0" font-size="10" fill="#595959" font-weight="400">way</text>
<text x="1617.0" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1659.1" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="2881.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="2881.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-6076">
<rect x="1798.0" y="2811.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="2812.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="2826.0" font-size="11" fill="#111111" font-weight="700">T-6076</text>
<foreignObject x="1952.0" y="2811.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6076"></span></foreignObject>
<text x="1809.0" y="2840.0" font-size="10" fill="#595959" font-weight="400">Open and close the console, and</text>
<text x="1809.0" y="2852.0" font-size="10" fill="#595959" font-weight="400">zoom the code</text>
<text x="1809.0" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1851.1" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="2868.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="2881.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="2881.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-6077">
<rect x="1414.0" y="2895.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="2896.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="2910.0" font-size="11" fill="#111111" font-weight="700">T-6077</text>
<foreignObject x="1568.0" y="2895.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6077"></span></foreignObject>
<text x="1425.0" y="2924.0" font-size="10" fill="#595959" font-weight="400">Give each project its own console</text>
<text x="1425.0" y="2952.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1467.1" y="2952.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="2952.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="2965.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="2965.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-6078">
<rect x="1606.0" y="2895.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="2896.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="2910.0" font-size="11" fill="#111111" font-weight="700">T-6078</text>
<foreignObject x="1760.0" y="2895.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6078"></span></foreignObject>
<text x="1617.0" y="2924.0" font-size="10" fill="#595959" font-weight="400">Preview a Page in the editor when</text>
<text x="1617.0" y="2936.0" font-size="10" fill="#595959" font-weight="400">its file runs</text>
<text x="1617.0" y="2952.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-o-T-6446"><text x="1659.1" y="2952.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="2952.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="2965.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="2965.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-o-T-4281"><g id="tg-o-T-6091"><title>T-4281, T-6091</title>
<rect x="1414.0" y="3005.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1422.0" y="3020.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1422.0" y="3034.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-o-T-4280"><text x="1449.6" y="3034.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4280</text></a>
<a href="#tg-o-T-6076"><text x="1485.8" y="3034.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6076</text></a>
<text x="1422.0" y="3075.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4281</text>
<text x="1458.1" y="3075.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6091</text>
</g></g></svg></figure><figure class="tg-fig tg-all" tabindex="0" role="group" aria-label="The graph with finished steps; scrolls sideways"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5260 4015" width="5260" height="4015" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" role="group" aria-labelledby="tg-f-t tg-f-d"><title id="tg-f-t">The app's tasks as a graph</title><desc id="tg-f-d">202 open app tasks in 20 features, one row per account, by category and feature; rows by what each needs. 7 account sessions at work. Top row: 27 being built, 68 free to start, 28 can't start (running work holds their files), 36 held (26 with no issue). With 375 finished steps.</desc><defs><marker id="tg-f-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#595959"/></marker><marker id="tg-f-arr-red" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#C8281D"/></marker></defs><rect width="100%" height="100%" fill="#FFFFFF"/><text x="16.0" y="208.0" font-size="13" fill="#6B6B69" font-weight="700">Finished</text>
<text x="16.0" y="224.0" font-size="11" fill="#6B6B69" font-weight="400">steps merged</text>
<text x="16.0" y="422.0" font-size="13" fill="#111111" font-weight="700">Top row</text>
<text x="16.0" y="438.0" font-size="11" fill="#595959" font-weight="400">waits on nothing</text>
<line x1="16.0" y1="400.0" x2="106.0" y2="400.0" stroke="#111111" stroke-width="2"/>
<text x="16.0" y="868.0" font-size="13" fill="#111111" font-weight="700">Row 2</text>
<text x="16.0" y="884.0" font-size="11" fill="#595959" font-weight="400">needs a task above</text>
<line x1="16.0" y1="846.0" x2="106.0" y2="846.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="1062.0" font-size="13" fill="#111111" font-weight="700">Row 3</text>
<text x="16.0" y="1078.0" font-size="11" fill="#595959" font-weight="400">needs a row-2 task</text>
<line x1="16.0" y1="1040.0" x2="106.0" y2="1040.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="1256.0" font-size="13" fill="#111111" font-weight="700">Row 4</text>
<text x="16.0" y="1272.0" font-size="11" fill="#595959" font-weight="400">needs a row-3 task</text>
<line x1="16.0" y1="1234.0" x2="106.0" y2="1234.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="1366.0" font-size="13" fill="#111111" font-weight="700">Row 5</text>
<text x="16.0" y="1382.0" font-size="11" fill="#595959" font-weight="400">needs a row-4 task</text>
<line x1="16.0" y1="1344.0" x2="106.0" y2="1344.0" stroke="#D6D6D3" stroke-width="1"/>
<g id="tg-f-acct-main">
<rect x="120.0" y="12.0" width="5124.0" height="1452.0" rx="14" fill="none" stroke="#1F4FA8" stroke-width="2.5"/>
</g>
<text x="136.0" y="35.0" font-size="17" fill="#111111" font-weight="700">Main account</text>
<text x="263.9" y="35.0" font-size="12" fill="#595959" font-weight="400">2 of 6 sessions at work · 8 features held with no session</text>
<a href="#tg-f-T-4190">
<rect x="136.0" y="45.0" width="139.8" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="1.6"/>
<text x="145.0" y="59.0" font-size="10.5"><tspan fill="#1F4FA8" font-weight="700">Main 1</tspan><tspan fill="#111111"> T-4190 building</tspan></text></a>
<a href="#tg-f-T-5795">
<rect x="281.8" y="45.0" width="139.8" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="1.6"/>
<text x="290.8" y="59.0" font-size="10.5"><tspan fill="#1F4FA8" font-weight="700">Main 2</tspan><tspan fill="#111111"> T-5795 building</tspan></text></a>
<rect x="427.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="443.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="459.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<rect x="475.6" y="48.0" width="12.0" height="14.0" rx="4" fill="none" stroke="#1F4FA8" stroke-width="1.2" stroke-dasharray="2 2"/>
<text x="493.6" y="59.0" font-size="10.5" fill="#595959" font-weight="400">4 free</text>
<rect x="136.0" y="76.0" width="1036.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="148.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Gallery, Settings and Pro</text>
<g id="tg-f-T-4190">
<rect x="148.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="2.2"/>
</g>
<text x="158.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4190 Settings and Pro: buy, restore, themes</text>
<foreignObject x="512.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4190"></span></foreignObject>
<text x="158.0" y="152.0" font-size="10" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">8 open · IN HAND · MAIN 1 · BUILDING</text>
<g id="tg-f-T-4183">
<rect x="552.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="562.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4183 The Gallery shows, previews and opens every</text>
<text x="562.0" y="134.0" font-size="12" fill="#111111" font-weight="700">premade</text>
<foreignObject x="916.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4183"></span></foreignObject>
<text x="562.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">11 open · HELD, NO SESSION · NO ISSUE · file overlap</text>
<g id="tg-f-T-4191">
<rect x="956.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="966.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4191 VoiceOver and</text>
<text x="966.0" y="134.0" font-size="12" fill="#111111" font-weight="700">large text work on ever…</text>
<foreignObject x="1128.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4191"></span></foreignObject>
<text x="966.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">2 open · HELD, NO SESSION · #414</text>
<text x="966.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">· iPhone check, test machine</text>
<rect x="1180.0" y="76.0" width="612.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1192.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">The 1.0 showcase premades</text>
<g id="tg-f-T-5795">
<rect x="1192.0" y="102.0" width="588.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#1F4FA8" stroke-width="2.2"/>
</g>
<text x="1202.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-5795 The 1.0 showcase premades are built and in the Gallery</text>
<foreignObject x="1748.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5795"></span></foreignObject>
<text x="1202.0" y="152.0" font-size="10" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">20 open · IN HAND · MAIN 2 · BUILDING</text>
<rect x="1800.0" y="76.0" width="228.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1812.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">The Builder</text>
<g id="tg-f-T-4477">
<rect x="1812.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1822.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4477 People build a</text>
<text x="1822.0" y="134.0" font-size="12" fill="#111111" font-weight="700">widget from blocks…</text>
<foreignObject x="1984.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4477"></span></foreignObject>
<text x="1822.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">3 open · FREE TO START</text>
<text x="1822.0" y="166.0" font-size="9" fill="#595959" font-weight="700" letter-spacing="0.2">NOT LENT: SHARES FILES WITH HELD</text>
<rect x="2036.0" y="76.0" width="1036.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2048.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">TestFlight and the App Store page</text>
<rect x="2048.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="2058.0" y="119.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="2058.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">2 open tasks</text>
<g id="tg-f-T-4193">
<rect x="2260.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="2270.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4193 TestFlight builds and the App Store page are</text>
<text x="2270.0" y="134.0" font-size="12" fill="#111111" font-weight="700">ready</text>
<foreignObject x="2624.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4193"></span></foreignObject>
<text x="2270.0" y="152.0" font-size="10" fill="#6E4E00" font-weight="700" letter-spacing="0.2">9 open · CAN'T START · HELD BY T-4192 · BUILDING</text>
<g id="tg-f-T-5796">
<rect x="2664.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="2674.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-5796 Internal TestFlight builds carry the test</text>
<text x="2674.0" y="134.0" font-size="12" fill="#111111" font-weight="700">widgets</text>
<foreignObject x="3028.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5796"></span></foreignObject>
<text x="2674.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">8 open · HELD, NO SESSION · NO ISSUE · waits on T-4556, waits on</text>
<text x="2674.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">T-4552, waits on T-0678, waits on T-4557, Investors</text>
<rect x="3080.0" y="76.0" width="440.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3092.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Foundations</text>
<rect x="3092.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="3102.0" y="119.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="3102.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">3 open tasks</text>
<g id="tg-f-T-4476">
<rect x="3304.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="3314.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4476 Projects get one</text>
<text x="3314.0" y="134.0" font-size="12" fill="#111111" font-weight="700">file, one ID and guarded…</text>
<foreignObject x="3476.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4476"></span></foreignObject>
<text x="3314.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">4 open · HELD, NO SESSION · #412</text>
<text x="3314.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">· iPhone check</text>
<rect x="3528.0" y="76.0" width="420.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3540.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">No category (paths outside every area)</text>
<rect x="3540.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="3550.0" y="119.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="3550.0" y="152.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">6 open tasks</text>
<rect x="3956.0" y="76.0" width="228.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3968.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Pages</text>
<g id="tg-f-T-4478">
<rect x="3968.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="3978.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4478 A project shows</text>
<text x="3978.0" y="134.0" font-size="12" fill="#111111" font-weight="700">a full-screen Page that…</text>
<foreignObject x="4140.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4478"></span></foreignObject>
<text x="3978.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">7 open · HELD, NO SESSION · NO</text>
<text x="3978.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">ISSUE · Investors, iPhone check…</text>
<rect x="4192.0" y="76.0" width="1036.0" height="1372.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4204.0" y="94.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Running scripts, device features and the network</text>
<g id="tg-f-T-4187">
<rect x="4204.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="4214.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4187 Scripts run, ask questions and stop cleanly</text>
<foreignObject x="4568.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4187"></span></foreignObject>
<text x="4214.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">5 open · HELD, NO SESSION · NO ISSUE · file overlap, waits on a task</text>
<g id="tg-f-T-4188">
<rect x="4608.0" y="102.0" width="396.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="4618.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4188 Location, steps and notifications work in</text>
<text x="4618.0" y="134.0" font-size="12" fill="#111111" font-weight="700">scripts and widgets</text>
<foreignObject x="4972.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4188"></span></foreignObject>
<text x="4618.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">7 open · HELD, NO SESSION · NO ISSUE · file overlap, waits on a task</text>
<g id="tg-f-T-4189">
<rect x="5012.0" y="102.0" width="204.0" height="1334.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="5022.0" y="119.0" font-size="12" fill="#111111" font-weight="700">T-4189 Scripts reach</text>
<text x="5022.0" y="134.0" font-size="12" fill="#111111" font-weight="700">any https service…</text>
<foreignObject x="5184.0" y="103.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4189"></span></foreignObject>
<text x="5022.0" y="152.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">5 open · HELD, NO SESSION · NO</text>
<text x="5022.0" y="165.0" font-size="10" fill="#A70201" font-weight="700" letter-spacing="0.2">ISSUE · refused step, test machine</text>
<text x="16.0" y="1682.0" font-size="13" fill="#6B6B69" font-weight="700">Finished</text>
<text x="16.0" y="1698.0" font-size="11" fill="#6B6B69" font-weight="400">steps merged</text>
<text x="16.0" y="2094.0" font-size="13" fill="#111111" font-weight="700">Top row</text>
<text x="16.0" y="2110.0" font-size="11" fill="#595959" font-weight="400">waits on nothing</text>
<line x1="16.0" y1="2072.0" x2="106.0" y2="2072.0" stroke="#111111" stroke-width="2"/>
<text x="16.0" y="2708.0" font-size="13" fill="#111111" font-weight="700">Row 2</text>
<text x="16.0" y="2724.0" font-size="11" fill="#595959" font-weight="400">needs a task above</text>
<line x1="16.0" y1="2686.0" x2="106.0" y2="2686.0" stroke="#D6D6D3" stroke-width="1"/>
<text x="16.0" y="2818.0" font-size="13" fill="#111111" font-weight="700">Row 3</text>
<text x="16.0" y="2834.0" font-size="11" fill="#595959" font-weight="400">needs a row-2 task</text>
<line x1="16.0" y1="2796.0" x2="106.0" y2="2796.0" stroke="#D6D6D3" stroke-width="1"/>
<g id="tg-f-acct-a">
<rect x="120.0" y="1486.0" width="2260.0" height="1430.0" rx="14" fill="none" stroke="#8A2C7A" stroke-width="2.5"/>
</g>
<text x="136.0" y="1509.0" font-size="17" fill="#111111" font-weight="700">Evan's account</text>
<text x="280.6" y="1509.0" font-size="12" fill="#595959" font-weight="400">2 of 2 sessions at work</text>
<a href="#tg-f-T-6501">
<rect x="136.0" y="1519.0" width="150.1" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#8A2C7A" stroke-width="1.6"/>
<text x="145.0" y="1533.0" font-size="10.5"><tspan fill="#8A2C7A" font-weight="700">Evan's 1</tspan><tspan fill="#111111"> T-6501 building</tspan></text></a>
<a href="#tg-f-T-5797">
<rect x="292.1" y="1519.0" width="150.1" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#8A2C7A" stroke-width="1.6"/>
<text x="301.1" y="1533.0" font-size="10.5"><tspan fill="#8A2C7A" font-weight="700">Evan's 2</tspan><tspan fill="#111111"> T-5797 building</tspan></text></a>
<text x="450.2" y="1533.0" font-size="10.5" fill="#595959" font-weight="400">none free</text>
<rect x="136.0" y="1550.0" width="2228.0" height="1350.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="148.0" y="1568.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Widgets on the Home Screen</text>
<g id="tg-f-T-5797">
<rect x="148.0" y="1576.0" width="396.0" height="1312.0" rx="8" fill="#FFFFFF" stroke="#8A2C7A" stroke-width="2.2"/>
</g>
<text x="158.0" y="1593.0" font-size="12" fill="#111111" font-weight="700">T-5797 Widgets animate smoothly within what Apple</text>
<text x="158.0" y="1608.0" font-size="12" fill="#111111" font-weight="700">allows</text>
<foreignObject x="512.0" y="1577.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5797"></span></foreignObject>
<text x="158.0" y="1626.0" font-size="10" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">12 open · IN HAND · EVAN'S 2 · BUILDING</text>
<g id="tg-f-T-4180">
<rect x="552.0" y="1576.0" width="588.0" height="1312.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="562.0" y="1593.0" font-size="12" fill="#111111" font-weight="700">T-4180 Every premade widget draws on the iPhone</text>
<foreignObject x="1108.0" y="1577.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4180"></span></foreignObject>
<text x="562.0" y="1626.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">16 open · FREE TO START</text>
<text x="562.0" y="1640.0" font-size="9" fill="#A70201" font-weight="700" letter-spacing="0.2">ITS OWN LINE CLOSED, STEPS OPEN</text>
<g id="tg-f-T-4181">
<rect x="1148.0" y="1576.0" width="588.0" height="1312.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1158.0" y="1593.0" font-size="12" fill="#111111" font-weight="700">T-4181 Widgets refresh on their own and by a tap</text>
<foreignObject x="1704.0" y="1577.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4181"></span></foreignObject>
<text x="1158.0" y="1626.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">21 open · FREE TO START</text>
<g id="tg-f-T-4182">
<rect x="1744.0" y="1576.0" width="396.0" height="1312.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1754.0" y="1593.0" font-size="12" fill="#111111" font-weight="700">T-4182 A failing widget says so and can recover</text>
<foreignObject x="2108.0" y="1577.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4182"></span></foreignObject>
<text x="1754.0" y="1626.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">11 open · FREE TO START</text>
<g id="tg-f-T-4185">
<rect x="2148.0" y="1576.0" width="204.0" height="1312.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="2158.0" y="1593.0" font-size="12" fill="#111111" font-weight="700">T-4185 Launcher</text>
<text x="2158.0" y="1608.0" font-size="12" fill="#111111" font-weight="700">widgets open the apps a…</text>
<foreignObject x="2320.0" y="1577.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4185"></span></foreignObject>
<text x="2158.0" y="1626.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">2 open · FREE TO START</text>
<text x="16.0" y="3147.0" font-size="13" fill="#6B6B69" font-weight="700">Finished</text>
<text x="16.0" y="3163.0" font-size="11" fill="#6B6B69" font-weight="400">steps merged</text>
<text x="16.0" y="3361.0" font-size="13" fill="#111111" font-weight="700">Top row</text>
<text x="16.0" y="3377.0" font-size="11" fill="#595959" font-weight="400">waits on nothing</text>
<line x1="16.0" y1="3339.0" x2="106.0" y2="3339.0" stroke="#111111" stroke-width="2"/>
<text x="16.0" y="3891.0" font-size="13" fill="#111111" font-weight="700">Row 2</text>
<text x="16.0" y="3907.0" font-size="11" fill="#595959" font-weight="400">needs a task above</text>
<line x1="16.0" y1="3869.0" x2="106.0" y2="3869.0" stroke="#D6D6D3" stroke-width="1"/>
<g id="tg-f-acct-b">
<rect x="120.0" y="2938.0" width="1900.0" height="1051.0" rx="14" fill="none" stroke="#0B6563" stroke-width="2.5"/>
</g>
<text x="136.0" y="2961.0" font-size="17" fill="#111111" font-weight="700">Jeremy's account</text>
<text x="305.4" y="2961.0" font-size="12" fill="#595959" font-weight="400">3 of 2 sessions at work</text>
<a href="#tg-f-T-6446">
<rect x="136.0" y="2971.0" width="165.4" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#0B6563" stroke-width="1.6"/>
<text x="145.0" y="2985.0" font-size="10.5"><tspan fill="#0B6563" font-weight="700">Jeremy's 1</tspan><tspan fill="#111111"> T-6446 building</tspan></text></a>
<a href="#tg-f-T-4192">
<rect x="307.4" y="2971.0" width="165.4" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#0B6563" stroke-width="1.6"/>
<text x="316.4" y="2985.0" font-size="10.5"><tspan fill="#0B6563" font-weight="700">Jeremy's 2</tspan><tspan fill="#111111"> T-4192 building</tspan></text></a>
<a href="#tg-f-T-6050">
<rect x="478.9" y="2971.0" width="165.4" height="20.0" rx="10.0" fill="#FFFFFF" stroke="#0B6563" stroke-width="1.6"/>
<text x="487.9" y="2985.0" font-size="10.5"><tspan fill="#0B6563" font-weight="700">Jeremy's 3</tspan><tspan fill="#111111"> T-6050 building</tspan></text></a>
<text x="652.3" y="2985.0" font-size="10.5" fill="#595959" font-weight="400">none free</text>
<rect x="136.0" y="3002.0" width="440.0" height="971.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="148.0" y="3020.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">Python in the app and packages</text>
<g id="tg-f-T-4192">
<rect x="148.0" y="3028.0" width="204.0" height="933.0" rx="8" fill="#FFFFFF" stroke="#0B6563" stroke-width="2.2"/>
</g>
<text x="158.0" y="3045.0" font-size="12" fill="#111111" font-weight="700">T-4192 Python in the</text>
<text x="158.0" y="3060.0" font-size="12" fill="#111111" font-weight="700">app: smaller bundle…</text>
<foreignObject x="320.0" y="3029.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4192"></span></foreignObject>
<text x="158.0" y="3078.0" font-size="10" fill="#0B6563" font-weight="700" letter-spacing="0.2">0 open · IN HAND · JEREMY'S 2 ·</text>
<text x="158.0" y="3091.0" font-size="10" fill="#0B6563" font-weight="700" letter-spacing="0.2">BUILDING</text>
<text x="158.0" y="3105.0" font-size="9" fill="#595959" font-weight="700" letter-spacing="0.2">HOLDS THE FILES OF</text>
<a href="#tg-f-T-4193"><text x="261.0" y="3105.0" font-size="9" fill="#111111" font-weight="700" letter-spacing="0.2">T-4193</text></a>
<a href="#tg-f-T-5086"><text x="299.3" y="3105.0" font-size="9" fill="#111111" font-weight="700" letter-spacing="0.2">T-5086</text></a>
<rect x="360.0" y="3028.0" width="204.0" height="933.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="370.0" y="3045.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="370.0" y="3078.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">1 open task</text>
<rect x="584.0" y="3002.0" width="1420.0" height="971.0" rx="10" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="596.0" y="3020.0" font-size="12" fill="#111111" font-weight="700" letter-spacing="0.1">The editor and a person's own scripts</text>
<g id="tg-f-T-4184">
<rect x="596.0" y="3028.0" width="396.0" height="933.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="606.0" y="3045.0" font-size="12" fill="#111111" font-weight="700">T-4184 A person's own script becomes a Home Screen</text>
<text x="606.0" y="3060.0" font-size="12" fill="#111111" font-weight="700">widget</text>
<foreignObject x="960.0" y="3029.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4184"></span></foreignObject>
<text x="606.0" y="3078.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">13 open · FREE TO START</text>
<rect x="1000.0" y="3028.0" width="396.0" height="933.0" rx="8" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="4 3"/>
<text x="1010.0" y="3045.0" font-size="12" fill="#111111" font-weight="700">Not in any feature</text>
<text x="1010.0" y="3078.0" font-size="10" fill="#595959" font-weight="700" letter-spacing="0.2">7 open tasks</text>
<g id="tg-f-T-4186">
<rect x="1404.0" y="3028.0" width="588.0" height="933.0" rx="8" fill="#FFFFFF" stroke="#111111" stroke-width="1.4"/>
</g>
<text x="1414.0" y="3045.0" font-size="12" fill="#111111" font-weight="700">T-4186 The editor completes code, shows errors and previews</text>
<foreignObject x="1960.0" y="3029.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4186"></span></foreignObject>
<text x="1414.0" y="3078.0" font-size="10" fill="#6E4E00" font-weight="700" letter-spacing="0.2">19 open · CAN'T START · HELD BY T-6446 · BUILDING +1</text>
<path d="M3834.0,482.0 C3834.0,667.0 3642.0,667.0 3642.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1038.0,2490.0 C1038.0,2591.0 654.0,2591.0 654.0,2691.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M250.0,482.0 C250.0,667.0 250.0,667.0 250.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M442.0,482.0 C442.0,667.0 250.0,667.0 250.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M5114.0,928.0 C5114.0,987.0 5114.0,987.0 5114.0,1045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M5114.0,482.0 C5114.0,667.0 5114.0,667.0 5114.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M5114.0,482.0 C5114.0,709.0 5114.0,709.0 5114.0,935.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1634.0,2322.0 C1634.0,3098.5 1506.0,3098.5 1506.0,3874.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M442.0,566.0 C442.0,709.0 654.0,709.0 654.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,482.0 C4070.0,667.0 4070.0,667.0 4070.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1294.0,482.0 C1294.0,667.0 1294.0,667.0 1294.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1294.0,928.0 C1294.0,987.0 4070.0,987.0 4070.0,1045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,482.0 C4070.0,709.0 4070.0,709.0 4070.0,935.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,482.0 C4070.0,667.0 1294.0,667.0 1294.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1294.0,928.0 C1294.0,987.0 1294.0,987.0 1294.0,1045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,482.0 C4070.0,764.0 1294.0,764.0 1294.0,1045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M890.0,3589.0 C890.0,3732.0 698.0,3732.0 698.0,3874.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M654.0,566.0 C654.0,709.0 654.0,709.0 654.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1914.0,182.0 C1914.0,614.0 2150.0,614.0 2150.0,1045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,182.0 C4070.0,766.0 1294.0,766.0 1294.0,1349.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M3194.0,482.0 C3194.0,1587.0 1250.0,1587.0 1250.0,2691.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,482.0 C4070.0,667.0 2766.0,667.0 2766.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M3406.0,482.0 C3406.0,667.0 2766.0,667.0 2766.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1342.0,2116.0 C1382.0,2116.0 2634.0,890.0 2674.0,890.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M3406.0,566.0 C3406.0,709.0 2766.0,709.0 2766.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M250.0,2154.0 C250.0,2423.0 250.0,2423.0 250.0,2691.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1914.0,182.0 C1914.0,614.0 2766.0,614.0 2766.0,1045.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,182.0 C4070.0,766.0 2766.0,766.0 2766.0,1349.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M2554.0,566.0 C2554.0,1629.0 1250.0,1629.0 1250.0,2691.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M1914.0,182.0 C1914.0,1492.0 250.0,1492.0 250.0,2801.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M250.0,2154.0 C250.0,2478.0 250.0,2478.0 250.0,2801.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M3406.0,650.0 C3406.0,751.0 3406.0,751.0 3406.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M3194.0,566.0 C3194.0,1629.0 2250.0,1629.0 2250.0,2691.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M698.0,3589.0 C698.0,3732.0 698.0,3732.0 698.0,3874.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M3406.0,182.0 C3406.0,656.0 4070.0,656.0 4070.0,1129.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1890.0,3757.0 C1890.0,3816.0 1506.0,3816.0 1506.0,3874.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M4070.0,1206.0 C4070.0,1223.0 4070.0,1223.0 4070.0,1239.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1914.0,566.0 C1914.0,709.0 1914.0,709.0 1914.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1294.0,818.0 C1294.0,835.0 654.0,835.0 654.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M1294.0,818.0 C1294.0,835.0 1294.0,835.0 1294.0,851.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M534.0,2200.0 C574.0,2200.0 1162.0,890.0 1202.0,890.0" fill="none" stroke="#8B8B89" stroke-width="1.1" stroke-dasharray="5 4" marker-end="url(#tg-f-arr)"/>
<path d="M2038.0,2322.0 C2038.0,2507.0 1846.0,2507.0 1846.0,2691.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M2038.0,2238.0 C2038.0,2465.0 1846.0,2465.0 1846.0,2691.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<path d="M250.0,2322.0 C250.0,2507.0 250.0,2507.0 250.0,2691.0" fill="none" stroke="#595959" stroke-width="1.3" marker-end="url(#tg-f-arr)"/>
<rect x="158.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0042</text>
<rect x="224.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0272</text>
<rect x="290.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0273</text>
<rect x="356.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0591</text>
<rect x="422.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0623</text>
<rect x="158.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0657</text>
<rect x="224.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0861</text>
<rect x="290.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2040</text>
<rect x="356.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2458</text>
<rect x="422.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2498</text>
<rect x="158.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2500</text>
<rect x="224.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2549</text>
<rect x="290.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2914</text>
<rect x="356.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3745</text>
<rect x="422.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4031</text>
<rect x="158.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4067</text>
<rect x="224.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4077</text>
<rect x="290.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4199</text>
<rect x="356.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4635</text>
<rect x="422.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4715</text>
<rect x="158.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4790</text>
<rect x="224.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4791</text>
<rect x="290.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4857</text>
<rect x="356.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4858</text>
<rect x="422.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4867</text>
<rect x="158.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4898</text>
<rect x="224.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4899</text>
<rect x="290.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5047</text>
<rect x="356.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5049</text>
<rect x="422.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5296</text>
<rect x="158.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5297</text>
<rect x="224.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5323</text>
<rect x="290.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5523</text>
<rect x="356.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5524</text>
<rect x="422.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5654</text>
<rect x="158.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5668</text>
<rect x="224.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5683</text>
<rect x="290.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5706</text>
<rect x="356.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5803</text>
<rect x="422.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="453.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5906</text>
<rect x="158.0" y="372.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="384.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5909</text>
<rect x="224.0" y="372.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="384.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5928</text>
<rect x="290.0" y="372.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="384.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5941</text>
<rect x="356.0" y="372.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="387.0" y="384.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5955</text>
<g id="tg-f-T-2987">
<rect x="158.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-2987</text>
<foreignObject x="312.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2987"></span></foreignObject>
<text x="169.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Turn on the approved Pro flags</text>
<text x="169.0" y="447.0" font-size="10" fill="#595959" font-weight="400">and themes</text>
<text x="169.0" y="463.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-f-T-2988">
<rect x="350.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="351.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-2988</text>
<foreignObject x="504.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2988"></span></foreignObject>
<text x="361.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Finish the editor theme picker on</text>
<text x="361.0" y="447.0" font-size="10" fill="#595959" font-weight="400">the Pro screen</text>
<text x="361.0" y="463.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-f-T-4688">
<rect x="158.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-4688</text>
<foreignObject x="312.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4688"></span></foreignObject>
<text x="169.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Build a Developer mode for</text>
<text x="169.0" y="531.0" font-size="10" fill="#595959" font-weight="400">testing Pro</text>
<text x="169.0" y="547.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-f-T-5050">
<rect x="350.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="351.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-5050</text>
<foreignObject x="504.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5050"></span></foreignObject>
<text x="361.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Send the Developer mode build for</text>
<text x="361.0" y="531.0" font-size="10" fill="#595959" font-weight="400">a phone check</text>
<text x="361.0" y="547.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-f-T-5631">
<rect x="158.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5631</text>
<foreignObject x="312.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5631"></span></foreignObject>
<text x="169.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Review the step 9 test fixes</text>
<text x="169.0" y="631.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
<text x="169.0" y="644.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-55 · T-6482</text>
<path d="M328.0,650.0 L342.0,636.0 L342.0,646.0 Q342.0,650.0 338.0,650.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-5742">
<rect x="350.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="351.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5742</text>
<foreignObject x="504.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5742"></span></foreignObject>
<text x="361.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Review the slow store check fix</text>
<text x="361.0" y="615.0" font-size="10" fill="#595959" font-weight="400">for tester widgets</text>
<text x="361.0" y="631.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 1 · BUILDING</text>
</g>
<g id="tg-f-T-4865">
<rect x="158.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="159.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="169.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-4865</text>
<foreignObject x="312.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4865"></span></foreignObject>
<text x="169.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Check Developer mode on a phone</text>
<text x="169.0" y="715.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#411</text>
</g>
<g id="tg-f-T-2989">
<rect x="158.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="166.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-2989</text>
<foreignObject x="312.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2989"></span></foreignObject>
<text x="166.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Add the theme picker UI test for</text>
<text x="166.0" y="893.0" font-size="10" fill="#595959" font-weight="400">the freeze row</text>
<text x="166.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-2987"><text x="199.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-2987</text></a>
<a href="#tg-f-T-2988"><text x="235.7" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-2988</text></a>
</g>
<rect x="562.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0191</text>
<rect x="628.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0193</text>
<rect x="694.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0811</text>
<rect x="760.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0901</text>
<rect x="826.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2268</text>
<rect x="562.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2296</text>
<rect x="628.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2372</text>
<rect x="694.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2409</text>
<rect x="760.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2723</text>
<rect x="826.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4047</text>
<rect x="562.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4060</text>
<rect x="628.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4082</text>
<rect x="694.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4139</text>
<rect x="760.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4148</text>
<rect x="826.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4517</text>
<rect x="562.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4639</text>
<rect x="628.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4640</text>
<rect x="694.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4641</text>
<rect x="760.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4646</text>
<rect x="826.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4648</text>
<rect x="562.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4895</text>
<rect x="628.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5012</text>
<rect x="694.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5035</text>
<rect x="760.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5269</text>
<rect x="826.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5270</text>
<rect x="562.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5289</text>
<rect x="628.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5317</text>
<rect x="694.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5318</text>
<rect x="760.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5319</text>
<rect x="826.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5542</text>
<rect x="562.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5561</text>
<rect x="628.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5630</text>
<rect x="694.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5709</text>
<rect x="760.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5842</text>
<rect x="826.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6042</text>
<rect x="562.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6247</text>
<rect x="628.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6331</text>
<g id="tg-f-T-4622">
<rect x="562.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4622</text>
<foreignObject x="716.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4622"></span></foreignObject>
<text x="573.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Earthquakes example treats an</text>
<text x="573.0" y="447.0" font-size="10" fill="#595959" font-weight="400">oversized magnitude as unknown</text>
<text x="573.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4647">
<rect x="754.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="755.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="765.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4647</text>
<foreignObject x="908.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4647"></span></foreignObject>
<text x="765.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Say the date under Today on</text>
<text x="765.0" y="447.0" font-size="10" fill="#595959" font-weight="400">Countdown Medium</text>
<text x="765.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4835">
<rect x="562.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-4835</text>
<foreignObject x="716.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4835"></span></foreignObject>
<text x="573.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Show an all-day event on its own</text>
<text x="573.0" y="531.0" font-size="10" fill="#595959" font-weight="400">date after travel</text>
<text x="573.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-5011">
<rect x="754.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="755.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="765.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-5011</text>
<foreignObject x="908.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5011"></span></foreignObject>
<text x="765.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Test the settings save's failed</text>
<text x="765.0" y="531.0" font-size="10" fill="#595959" font-weight="400">flush and document it</text>
<text x="765.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-5708">
<rect x="562.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5708</text>
<foreignObject x="716.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5708"></span></foreignObject>
<text x="573.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Clear the add-to-home steps</text>
<text x="573.0" y="615.0" font-size="10" fill="#595959" font-weight="400">before TestFlight</text>
<text x="573.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-5896">
<rect x="754.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="755.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="765.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5896</text>
<foreignObject x="908.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5896"></span></foreignObject>
<text x="765.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Fix the failed MacBook job for</text>
<text x="765.0" y="615.0" font-size="10" fill="#595959" font-weight="400">PyWidgetTests</text>
<text x="765.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
<text x="765.0" y="644.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-281 · T-6482</text>
<path d="M924.0,650.0 L938.0,636.0 L938.0,646.0 Q938.0,650.0 934.0,650.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6502">
<rect x="562.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="563.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="573.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-6502</text>
<foreignObject x="716.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6502"></span></foreignObject>
<text x="573.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Open the right Habits copy from</text>
<text x="573.0" y="699.0" font-size="10" fill="#595959" font-weight="400">an older link</text>
<text x="573.0" y="715.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4468"><g id="tg-f-T-4904"><g id="tg-f-T-4905"><g id="tg-f-T-6381"><title>T-4468, T-4904, T-4905, T-6381</title>
<rect x="562.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="570.0" y="867.0" font-size="11" fill="#111111" font-weight="700">4 steps wait here</text>
<text x="570.0" y="881.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-4835"><text x="597.6" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4835</text></a>
<a href="#tg-f-T-5050"><text x="633.8" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5050</text></a>
<a href="#tg-f-T-6385"><text x="669.9" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6385</text></a>
<text x="570.0" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4468</text>
<text x="606.1" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4904</text>
<text x="642.2" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4905</text>
<text x="678.4" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6381</text>
</g></g></g></g>
<rect x="966.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="997.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1117</text>
<rect x="1032.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1063.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1243</text>
<rect x="966.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="997.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1444</text>
<rect x="1032.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1063.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1445</text>
<rect x="966.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="997.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5881</text>
<g id="tg-f-T-0479">
<rect x="966.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="967.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="977.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0479</text>
<foreignObject x="1120.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0479"></span></foreignObject>
<text x="977.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Check VoiceOver and text size on</text>
<text x="977.0" y="447.0" font-size="10" fill="#595959" font-weight="400">a real iPhone</text>
<text x="977.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#414</text>
</g>
<g id="tg-f-T-0894">
<rect x="966.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="967.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="977.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-0894</text>
<foreignObject x="1120.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0894"></span></foreignObject>
<text x="977.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Check the widget card at large</text>
<text x="977.0" y="531.0" font-size="10" fill="#595959" font-weight="400">text sizes</text>
<text x="977.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#414</text>
</g>
<rect x="1202.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1233.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4707</text>
<rect x="1268.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1299.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4708</text>
<rect x="1334.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1365.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4709</text>
<rect x="1400.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1431.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4710</text>
<rect x="1466.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1497.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5001</text>
<rect x="1532.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1563.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5290</text>
<rect x="1598.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1629.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5539</text>
<rect x="1664.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1695.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5936</text>
<rect x="1202.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1233.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5939</text>
<g id="tg-f-T-4672">
<rect x="1202.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4672</text>
<foreignObject x="1356.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4672"></span></foreignObject>
<text x="1213.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Plan the 1.0 showcase premades</text>
<text x="1213.0" y="463.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-4713">
<rect x="1394.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4713</text>
<foreignObject x="1548.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4713"></span></foreignObject>
<text x="1405.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Add a star-history line to the</text>
<text x="1405.0" y="447.0" font-size="10" fill="#595959" font-weight="400">GitHub premade</text>
<text x="1405.0" y="463.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-4794">
<rect x="1586.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4794</text>
<foreignObject x="1740.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4794"></span></foreignObject>
<text x="1597.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Show background refresh on the</text>
<text x="1597.0" y="447.0" font-size="10" fill="#595959" font-weight="400">Pro screen only when built</text>
<text x="1597.0" y="463.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-4797">
<rect x="1202.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-4797</text>
<foreignObject x="1356.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4797"></span></foreignObject>
<text x="1213.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Name the Sky premade's almanac</text>
<text x="1213.0" y="531.0" font-size="10" fill="#595959" font-weight="400">source and its cost</text>
<text x="1213.0" y="547.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-4799">
<rect x="1394.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-4799</text>
<foreignObject x="1548.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4799"></span></foreignObject>
<text x="1405.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Correct two citations in the</text>
<text x="1405.0" y="531.0" font-size="10" fill="#595959" font-weight="400">showcase premades plan</text>
<text x="1405.0" y="547.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-5494">
<rect x="1586.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-5494</text>
<foreignObject x="1740.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5494"></span></foreignObject>
<text x="1597.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Give Day phases one way to fetch</text>
<text x="1597.0" y="531.0" font-size="10" fill="#595959" font-weight="400">train times</text>
<text x="1597.0" y="547.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-5495">
<rect x="1202.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5495</text>
<foreignObject x="1356.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5495"></span></foreignObject>
<text x="1213.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Make the Day phases Gallery claim</text>
<text x="1213.0" y="615.0" font-size="10" fill="#595959" font-weight="400">always true</text>
<text x="1213.0" y="631.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-5496">
<rect x="1394.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5496</text>
<foreignObject x="1548.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5496"></span></foreignObject>
<text x="1405.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Carry the Day phases refresh</text>
<text x="1405.0" y="615.0" font-size="10" fill="#595959" font-weight="400">hedges into s0 and s9</text>
<text x="1405.0" y="631.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-5497">
<rect x="1586.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5497</text>
<foreignObject x="1740.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5497"></span></foreignObject>
<text x="1597.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Note how train data can reach the</text>
<text x="1597.0" y="615.0" font-size="10" fill="#595959" font-weight="400">widget intact</text>
<text x="1597.0" y="631.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-5503">
<rect x="1202.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-5503</text>
<foreignObject x="1356.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5503"></span></foreignObject>
<text x="1213.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Make the run design let</text>
<text x="1213.0" y="699.0" font-size="10" fill="#595959" font-weight="400">Pro-tagged premades draw for…</text>
<text x="1213.0" y="715.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
<text x="1213.0" y="728.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-37 · T-6482</text>
<path d="M1372.0,734.0 L1386.0,720.0 L1386.0,730.0 Q1386.0,734.0 1382.0,734.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-5816">
<rect x="1394.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1395.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1405.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-5816</text>
<foreignObject x="1548.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5816"></span></foreignObject>
<text x="1405.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Give every premade and test</text>
<text x="1405.0" y="699.0" font-size="10" fill="#595959" font-weight="400">widget a refresh button</text>
<text x="1405.0" y="715.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-6058">
<rect x="1586.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1587.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1597.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-6058</text>
<foreignObject x="1740.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6058"></span></foreignObject>
<text x="1597.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Check a site address when the</text>
<text x="1597.0" y="699.0" font-size="10" fill="#595959" font-weight="400">Page saves</text>
<text x="1597.0" y="715.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-6385">
<rect x="1202.0" y="742.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="1203.1" y="743.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="757.0" font-size="11" fill="#111111" font-weight="700">T-6385</text>
<foreignObject x="1356.0" y="742.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6385"></span></foreignObject>
<text x="1213.0" y="771.0" font-size="10" fill="#595959" font-weight="400">Add a dice and coin flip premade</text>
<text x="1213.0" y="799.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">IN HAND · MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-4673"><g id="tg-f-T-4706"><g id="tg-f-T-4711"><g id="tg-f-T-6450"><title>T-4673, T-4706, T-4711, T-6450</title>
<rect x="1202.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1210.0" y="867.0" font-size="11" fill="#111111" font-weight="700">4 steps wait here</text>
<text x="1210.0" y="881.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-4556"><text x="1237.6" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
<a href="#tg-f-T-4672"><text x="1273.8" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4672</text></a>
<a href="#tg-f-T-6385"><text x="1309.9" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6385</text></a>
<a href="#tg-f-T-6408"><text x="1346.0" y="881.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6408</text></a>
<text x="1210.0" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4673 →</text>
<a href="#tg-f-T-4704"><text x="1253.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4704</text></a>
<a href="#tg-f-T-4712"><text x="1289.7" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4712</text></a>
<a href="#tg-f-T-4766"><text x="1325.9" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4766</text></a>
<text x="1210.0" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4706</text>
<text x="1246.1" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4711</text>
<text x="1282.2" y="922.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6450</text>
</g></g></g></g>
<g id="tg-f-T-4712"><g id="tg-f-T-4766"><title>T-4712, T-4766</title>
<rect x="1202.0" y="1046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1210.0" y="1061.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1210.0" y="1075.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-4556"><text x="1237.6" y="1075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
<a href="#tg-f-T-4673"><text x="1273.8" y="1075.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4673</text></a>
<text x="1210.0" y="1116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4712</text>
<text x="1246.1" y="1116.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4766</text>
</g></g>
<g id="tg-f-T-5434">
<rect x="1202.0" y="1350.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="1210.0" y="1365.0" font-size="11" fill="#111111" font-weight="700">T-5434</text>
<foreignObject x="1356.0" y="1350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5434"></span></foreignObject>
<text x="1210.0" y="1379.0" font-size="10" fill="#595959" font-weight="400">Make a TV show ratings premade</text>
<text x="1210.0" y="1391.0" font-size="10" fill="#595959" font-weight="400">with its own Page</text>
<text x="1210.0" y="1407.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4478"><text x="1243.6" y="1407.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4478</text></a>
</g>
<rect x="1822.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1853.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5819</text>
<rect x="1888.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1919.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6069</text>
<g id="tg-f-T-5817">
<rect x="1822.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1830.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-5817</text>
<foreignObject x="1976.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5817"></span></foreignObject>
<text x="1830.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Start every Builder widget with a</text>
<text x="1830.0" y="447.0" font-size="10" fill="#595959" font-weight="400">refresh button</text>
</g>
<g id="tg-f-T-6081">
<rect x="1822.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1830.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-6081</text>
<foreignObject x="1976.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6081"></span></foreignObject>
<text x="1830.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Test a project's data and its</text>
<text x="1830.0" y="531.0" font-size="10" fill="#595959" font-weight="400">widget in the app</text>
</g>
<g id="tg-f-T-6323">
<rect x="1822.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="1830.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-6323</text>
<foreignObject x="1976.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6323"></span></foreignObject>
<text x="1830.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Show in the Builder where a script</text>
<text x="1830.0" y="893.0" font-size="10" fill="#595959" font-weight="400">runs</text>
<text x="1830.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-6081"><text x="1863.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6081</text></a>
</g>
<g id="tg-f-T-6422">
<rect x="2058.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="2066.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-6422</text>
<foreignObject x="2212.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6422"></span></foreignObject>
<text x="2066.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Settle whether install from a file</text>
<text x="2066.0" y="447.0" font-size="10" fill="#595959" font-weight="400">is in 1.0</text>
<text x="2066.0" y="463.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4192 · T-6482</text>
<path d="M2228.0,482.0 L2242.0,468.0 L2242.0,478.0 Q2242.0,482.0 2238.0,482.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-5083">
<rect x="2058.0" y="1046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2066.0" y="1061.0" font-size="11" fill="#111111" font-weight="700">T-5083</text>
<foreignObject x="2212.0" y="1046.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5083"></span></foreignObject>
<text x="2066.0" y="1075.0" font-size="10" fill="#595959" font-weight="400">Put the Builder gallery question</text>
<text x="2066.0" y="1087.0" font-size="10" fill="#595959" font-weight="400">for Apple to Investors</text>
<text x="2066.0" y="1103.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4477"><text x="2099.6" y="1103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4477</text></a>
<a href="#tg-f-T-4670"><text x="2135.7" y="1103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4670</text></a>
<text x="2066.0" y="1116.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-48 · T-6482</text>
<path d="M2228.0,1122.0 L2242.0,1108.0 L2242.0,1118.0 Q2242.0,1122.0 2238.0,1122.0 z" fill="#111111"/>
</g>
<rect x="2270.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2301.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0261</text>
<rect x="2336.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2367.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0757</text>
<rect x="2402.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2433.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1119</text>
<rect x="2468.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2499.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1154</text>
<rect x="2534.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2565.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2612</text>
<rect x="2270.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2301.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2691</text>
<rect x="2336.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2367.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3281</text>
<rect x="2402.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2433.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3349</text>
<rect x="2468.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2499.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3350</text>
<rect x="2534.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2565.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4063</text>
<rect x="2270.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2301.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4626</text>
<rect x="2336.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2367.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4637</text>
<rect x="2402.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2433.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4999</text>
<rect x="2468.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2499.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5303</text>
<rect x="2534.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2565.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5304</text>
<rect x="2270.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2301.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5313</text>
<rect x="2336.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2367.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5526</text>
<rect x="2402.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2433.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5544</text>
<rect x="2468.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2499.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5562</text>
<rect x="2534.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2565.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6129</text>
<rect x="2270.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2301.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6130</text>
<g id="tg-f-T-0337">
<rect x="2270.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0337</text>
<foreignObject x="2424.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0337"></span></foreignObject>
<text x="2281.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Confirm the revenue memo's</text>
<text x="2281.0" y="447.0" font-size="10" fill="#595959" font-weight="400">facts from Apple pages</text>
<text x="2281.0" y="463.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2323.1" y="463.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="463.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="476.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-0556">
<rect x="2462.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0556</text>
<foreignObject x="2616.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0556"></span></foreignObject>
<text x="2473.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Take the app pictures that were</text>
<text x="2473.0" y="447.0" font-size="10" fill="#595959" font-weight="400">missing</text>
<text x="2473.0" y="463.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2515.1" y="463.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="463.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="476.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-0788">
<rect x="2270.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-0788</text>
<foreignObject x="2424.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0788"></span></foreignObject>
<text x="2281.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Do the final sweep of launch</text>
<text x="2281.0" y="531.0" font-size="10" fill="#595959" font-weight="400">posts and press kit</text>
<text x="2281.0" y="547.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2323.1" y="547.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="547.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="560.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-2943">
<rect x="2462.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-2943</text>
<foreignObject x="2616.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2943"></span></foreignObject>
<text x="2473.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Send up the gate build and</text>
<text x="2473.0" y="531.0" font-size="10" fill="#595959" font-weight="400">confirm it stays internal</text>
<text x="2473.0" y="547.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2515.1" y="547.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="547.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="560.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-3081">
<rect x="2270.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-3081</text>
<foreignObject x="2424.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3081"></span></foreignObject>
<text x="2281.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Add the Python frameworks'</text>
<text x="2281.0" y="615.0" font-size="10" fill="#595959" font-weight="400">debug symbols to test builds</text>
<text x="2281.0" y="631.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2323.1" y="631.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="631.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="644.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-5305">
<rect x="2462.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5305</text>
<foreignObject x="2616.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5305"></span></foreignObject>
<text x="2473.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Cancelled tap row and steady lock</text>
<text x="2473.0" y="615.0" font-size="10" fill="#595959" font-weight="400">wait clock</text>
<text x="2473.0" y="631.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2515.1" y="631.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="631.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="644.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-5952">
<rect x="2270.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2281.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-5952</text>
<foreignObject x="2424.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5952"></span></foreignObject>
<text x="2281.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Give the Projects screen one</text>
<text x="2281.0" y="699.0" font-size="10" fill="#595959" font-weight="400">background</text>
<text x="2281.0" y="715.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2323.1" y="715.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2359.2" y="715.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2281.0" y="728.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-6267">
<rect x="2462.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2463.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="2473.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-6267</text>
<foreignObject x="2616.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6267"></span></foreignObject>
<text x="2473.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Tidy the tap clock tests and s7</text>
<text x="2473.0" y="699.0" font-size="10" fill="#595959" font-weight="400">row wording</text>
<text x="2473.0" y="715.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="2515.1" y="715.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="2551.2" y="715.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="2473.0" y="728.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
</g>
<g id="tg-f-T-1216">
<rect x="2270.0" y="742.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2271.1" y="743.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2281.0" y="757.0" font-size="11" fill="#111111" font-weight="700">T-1216</text>
<foreignObject x="2424.0" y="742.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1216"></span></foreignObject>
<text x="2281.0" y="771.0" font-size="10" fill="#595959" font-weight="400">Ask Investors for App Store</text>
<text x="2281.0" y="783.0" font-size="10" fill="#595959" font-weight="400">Connect contact details</text>
<text x="2281.0" y="799.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#90</text>
</g>
<rect x="2674.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2705.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5657</text>
<g id="tg-f-T-5658">
<rect x="2674.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2675.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2685.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-5658</text>
<foreignObject x="2828.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5658"></span></foreignObject>
<text x="2685.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Build the permissions test widget</text>
<text x="2685.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#413</text>
</g>
<g id="tg-f-T-5660">
<rect x="2866.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2867.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2877.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-5660</text>
<foreignObject x="3020.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5660"></span></foreignObject>
<text x="2877.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Build the Python in the widget</text>
<text x="2877.0" y="447.0" font-size="10" fill="#595959" font-weight="400">test widget</text>
<text x="2877.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-5661">
<rect x="2674.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2675.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2685.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-5661</text>
<foreignObject x="2828.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5661"></span></foreignObject>
<text x="2685.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Build the shipped libraries test</text>
<text x="2685.0" y="531.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2685.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#413</text>
</g>
<g id="tg-f-T-5665">
<rect x="2866.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2867.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2877.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-5665</text>
<foreignObject x="3020.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5665"></span></foreignObject>
<text x="2877.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Review the test widget list</text>
<text x="2877.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-6057">
<rect x="2674.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="2675.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="2685.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-6057</text>
<foreignObject x="2828.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6057"></span></foreignObject>
<text x="2685.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Run a test widget's checks in the</text>
<text x="2685.0" y="615.0" font-size="10" fill="#595959" font-weight="400">app itself</text>
<text x="2685.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-5659">
<rect x="2674.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2682.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-5659</text>
<foreignObject x="2828.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5659"></span></foreignObject>
<text x="2682.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Build the taps and buttons test</text>
<text x="2682.0" y="893.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2682.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4556"><text x="2715.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
<a href="#tg-f-T-4552"><text x="2751.7" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4552</text></a>
<a href="#tg-f-T-0678"><text x="2787.8" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0678</text></a>
<text x="2823.9" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1</text>
</g>
<g id="tg-f-T-5663">
<rect x="2674.0" y="1046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2682.0" y="1061.0" font-size="11" fill="#111111" font-weight="700">T-5663</text>
<foreignObject x="2828.0" y="1046.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5663"></span></foreignObject>
<text x="2682.0" y="1075.0" font-size="10" fill="#595959" font-weight="400">Build the Builder edge cases test</text>
<text x="2682.0" y="1087.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2682.0" y="1103.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4477"><text x="2715.6" y="1103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4477</text></a>
</g>
<g id="tg-f-T-5664">
<rect x="2674.0" y="1350.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2682.0" y="1365.0" font-size="11" fill="#111111" font-weight="700">T-5664</text>
<foreignObject x="2828.0" y="1350.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5664"></span></foreignObject>
<text x="2682.0" y="1379.0" font-size="10" fill="#595959" font-weight="400">Build the Page and project test</text>
<text x="2682.0" y="1391.0" font-size="10" fill="#595959" font-weight="400">widget</text>
<text x="2682.0" y="1407.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4478"><text x="2715.6" y="1407.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4478</text></a>
</g>
<g id="tg-f-T-0680">
<rect x="3102.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3110.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0680</text>
<foreignObject x="3256.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0680"></span></foreignObject>
<text x="3110.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Run the device test session for</text>
<text x="3110.0" y="447.0" font-size="10" fill="#595959" font-weight="400">the widget extension</text>
<text x="3110.0" y="463.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-59 · T-6482</text>
<path d="M3272.0,482.0 L3286.0,468.0 L3286.0,478.0 Q3286.0,482.0 3282.0,482.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-3107">
<rect x="3102.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3110.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-3107</text>
<foreignObject x="3256.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3107"></span></foreignObject>
<text x="3110.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Read the phones' real numbers</text>
<text x="3110.0" y="531.0" font-size="10" fill="#595959" font-weight="400">from the gate build</text>
<text x="3110.0" y="547.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-59 · T-6482</text>
<path d="M3272.0,566.0 L3286.0,552.0 L3286.0,562.0 Q3286.0,566.0 3282.0,566.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6080">
<rect x="3102.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3110.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-6080</text>
<foreignObject x="3256.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6080"></span></foreignObject>
<text x="3110.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Test the pinned virtualenv zipapp</text>
<text x="3110.0" y="615.0" font-size="10" fill="#595959" font-weight="400">in the real build sandbox</text>
<text x="3110.0" y="631.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-162 · T-6482</text>
<path d="M3272.0,650.0 L3286.0,636.0 L3286.0,646.0 Q3286.0,650.0 3282.0,650.0 z" fill="#111111"/>
</g>
<rect x="3314.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4548</text>
<rect x="3380.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4549</text>
<rect x="3314.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4856</text>
<rect x="3380.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5815</text>
<rect x="3314.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5889</text>
<rect x="3380.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5891</text>
<rect x="3314.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5907</text>
<rect x="3380.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5910</text>
<rect x="3314.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5913</text>
<rect x="3380.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5914</text>
<rect x="3314.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5915</text>
<rect x="3380.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5916</text>
<rect x="3314.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5942</text>
<rect x="3380.0" y="328.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="340.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5959</text>
<rect x="3314.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3345.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5960</text>
<rect x="3380.0" y="350.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="3411.0" y="362.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6175</text>
<g id="tg-f-T-4552">
<rect x="3314.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3315.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3325.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4552</text>
<foreignObject x="3468.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4552"></span></foreignObject>
<text x="3325.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Route a widget tap by its chosen</text>
<text x="3325.0" y="447.0" font-size="10" fill="#595959" font-weight="400">action</text>
<text x="3325.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#412</text>
</g>
<g id="tg-f-T-4557">
<rect x="3314.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3315.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3325.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-4557</text>
<foreignObject x="3468.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4557"></span></foreignObject>
<text x="3325.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Build the When tapped setting</text>
<text x="3325.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#412</text>
</g>
<g id="tg-f-T-5911">
<rect x="3314.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3315.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3325.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-5911</text>
<foreignObject x="3468.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5911"></span></foreignObject>
<text x="3325.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Move existing projects to the</text>
<text x="3325.0" y="615.0" font-size="10" fill="#595959" font-weight="400">format 2 manifest</text>
<text x="3325.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#412</text>
</g>
<g id="tg-f-T-5912">
<rect x="3314.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3322.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-5912</text>
<foreignObject x="3468.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5912"></span></foreignObject>
<text x="3322.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Give each project one ID, checked</text>
<text x="3322.0" y="893.0" font-size="10" fill="#595959" font-weight="400">at every listing</text>
<text x="3322.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-5911"><text x="3355.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5911</text></a>
</g>
<g id="tg-f-T-4840">
<rect x="3550.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4840</text>
<foreignObject x="3704.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4840"></span></foreignObject>
<text x="3558.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Read the sensor rows from the</text>
<text x="3558.0" y="447.0" font-size="10" fill="#595959" font-weight="400">gate build's export</text>
<text x="3558.0" y="463.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-59 · T-6482</text>
<path d="M3720.0,482.0 L3734.0,468.0 L3734.0,478.0 Q3734.0,482.0 3730.0,482.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-5462">
<rect x="3742.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3750.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-5462</text>
<foreignObject x="3896.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5462"></span></foreignObject>
<text x="3750.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Measure marketplace Python on a</text>
<text x="3750.0" y="447.0" font-size="10" fill="#595959" font-weight="400">real iPhone</text>
<text x="3750.0" y="463.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-21 · T-6482</text>
<path d="M3912.0,482.0 L3926.0,468.0 L3926.0,478.0 Q3926.0,482.0 3922.0,482.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-5546">
<rect x="3550.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-5546</text>
<foreignObject x="3704.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5546"></span></foreignObject>
<text x="3558.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Check the copied versions of</text>
<text x="3558.0" y="531.0" font-size="10" fill="#595959" font-weight="400">licence parts</text>
<text x="3558.0" y="547.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-213 · T-6482</text>
<path d="M3720.0,566.0 L3734.0,552.0 L3734.0,562.0 Q3734.0,566.0 3730.0,566.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6229">
<rect x="3742.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3750.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-6229</text>
<foreignObject x="3896.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6229"></span></foreignObject>
<text x="3750.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Prove the Motion crash test fails</text>
<text x="3750.0" y="531.0" font-size="10" fill="#595959" font-weight="400">without its fix</text>
<text x="3750.0" y="547.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4187 · T-6482</text>
<path d="M3912.0,566.0 L3926.0,552.0 L3926.0,562.0 Q3926.0,566.0 3922.0,566.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6325">
<rect x="3550.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-6325</text>
<foreignObject x="3704.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6325"></span></foreignObject>
<text x="3558.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Find why the net footprint test</text>
<text x="3558.0" y="615.0" font-size="10" fill="#595959" font-weight="400">fails every app merge</text>
<text x="3558.0" y="631.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-346 · T-6482</text>
<path d="M3720.0,650.0 L3734.0,636.0 L3734.0,646.0 Q3734.0,650.0 3730.0,650.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-0044">
<rect x="3550.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3558.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-0044</text>
<foreignObject x="3704.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0044"></span></foreignObject>
<text x="3558.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Test running marketplace Python</text>
<text x="3558.0" y="893.0" font-size="10" fill="#595959" font-weight="400">inside a web view</text>
<text x="3558.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-5462"><text x="3591.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5462</text></a>
<text x="3558.0" y="922.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-21 · T-6482</text>
<path d="M3720.0,928.0 L3734.0,914.0 L3734.0,924.0 Q3734.0,928.0 3730.0,928.0 z" fill="#111111"/>
</g>
<rect x="3978.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4009.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4550</text>
<rect x="4044.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4075.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4553</text>
<rect x="3978.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4009.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4554</text>
<rect x="4044.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4075.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4659</text>
<rect x="3978.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4009.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4660</text>
<rect x="4044.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4075.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4863</text>
<rect x="3978.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4009.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5014</text>
<rect x="4044.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4075.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5015</text>
<rect x="3978.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4009.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5309</text>
<rect x="4044.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4075.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5934</text>
<rect x="3978.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4009.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6117</text>
<rect x="4044.0" y="306.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4075.0" y="318.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6199</text>
<g id="tg-f-T-4556">
<rect x="3978.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3979.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3989.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-4556</text>
<foreignObject x="4132.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4556"></span></foreignObject>
<text x="3989.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Draw buttons as links or intents</text>
<text x="3989.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4577">
<rect x="3978.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="3979.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="3989.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-4577</text>
<foreignObject x="4132.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4577"></span></foreignObject>
<text x="3989.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Keep a widget run safe when the</text>
<text x="3989.0" y="531.0" font-size="10" fill="#595959" font-weight="400">app is suspended</text>
<text x="3989.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4559">
<rect x="3978.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-4559</text>
<foreignObject x="4132.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4559"></span></foreignObject>
<text x="3986.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Check widget buttons on phones</text>
<text x="3986.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4556"><text x="4019.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
</g>
<g id="tg-f-T-4705">
<rect x="3978.0" y="936.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="951.0" font-size="11" fill="#111111" font-weight="700">T-4705</text>
<foreignObject x="4132.0" y="936.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4705"></span></foreignObject>
<text x="3986.0" y="965.0" font-size="10" fill="#595959" font-weight="400">Habit tracker gets a Done today</text>
<text x="3986.0" y="977.0" font-size="10" fill="#595959" font-weight="400">button</text>
<text x="3986.0" y="993.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4556"><text x="4019.6" y="993.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4556</text></a>
</g>
<g id="tg-f-T-4704">
<rect x="3978.0" y="1046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="1061.0" font-size="11" fill="#111111" font-weight="700">T-4704</text>
<foreignObject x="4132.0" y="1046.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4704"></span></foreignObject>
<text x="3986.0" y="1075.0" font-size="10" fill="#595959" font-weight="400">Add time and stop fields to a</text>
<text x="3986.0" y="1087.0" font-size="10" fill="#595959" font-weight="400">premade's settings Page</text>
<text x="3986.0" y="1103.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4673"><text x="4019.6" y="1103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4673</text></a>
</g>
<g id="tg-f-T-6084">
<rect x="3978.0" y="1130.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="1145.0" font-size="11" fill="#111111" font-weight="700">T-6084</text>
<foreignObject x="4132.0" y="1130.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6084"></span></foreignObject>
<text x="3986.0" y="1159.0" font-size="10" fill="#595959" font-weight="400">Make a widget's settings screen</text>
<text x="3986.0" y="1171.0" font-size="10" fill="#595959" font-weight="400">its Page</text>
<text x="3986.0" y="1187.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4476"><text x="4019.6" y="1187.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4476</text></a>
</g>
<g id="tg-f-T-6108">
<rect x="3978.0" y="1240.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="3986.0" y="1255.0" font-size="11" fill="#111111" font-weight="700">T-6108</text>
<foreignObject x="4132.0" y="1240.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6108"></span></foreignObject>
<text x="3986.0" y="1269.0" font-size="10" fill="#595959" font-weight="400">Let anyone get a Pro premade,</text>
<text x="3986.0" y="1281.0" font-size="10" fill="#595959" font-weight="400">edit it with Pro</text>
<text x="3986.0" y="1297.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-6084"><text x="4019.6" y="1297.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6084</text></a>
</g>
<rect x="4214.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4245.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0458</text>
<rect x="4280.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4311.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2057</text>
<rect x="4346.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4377.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2266</text>
<rect x="4412.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4443.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2487</text>
<rect x="4478.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4509.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2583</text>
<rect x="4214.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4245.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2717</text>
<rect x="4280.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4311.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3098</text>
<rect x="4346.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4377.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6143</text>
<rect x="4412.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4443.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6144</text>
<g id="tg-f-T-0392">
<rect x="4214.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4215.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4225.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0392</text>
<foreignObject x="4368.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0392"></span></foreignObject>
<text x="4225.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Move test sources into fixture</text>
<text x="4225.0" y="447.0" font-size="10" fill="#595959" font-weight="400">files</text>
<text x="4225.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-0447">
<rect x="4406.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4407.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4417.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0447</text>
<foreignObject x="4560.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0447"></span></foreignObject>
<text x="4417.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Show native prompts when a</text>
<text x="4417.0" y="447.0" font-size="10" fill="#595959" font-weight="400">script asks the user</text>
<text x="4417.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-0518">
<rect x="4214.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4215.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4225.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-0518</text>
<foreignObject x="4368.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0518"></span></foreignObject>
<text x="4225.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Draw the idle console input bar</text>
<text x="4225.0" y="531.0" font-size="10" fill="#595959" font-weight="400">when ready</text>
<text x="4225.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-2629">
<rect x="4406.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4407.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4417.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-2629</text>
<foreignObject x="4560.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2629"></span></foreignObject>
<text x="4417.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Finish the prompt alert checks</text>
<text x="4417.0" y="531.0" font-size="10" fill="#595959" font-weight="400">once the suite is green</text>
<text x="4417.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-6159">
<rect x="4214.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4215.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4225.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-6159</text>
<foreignObject x="4368.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6159"></span></foreignObject>
<text x="4225.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Quiet two unused Restart tasks</text>
<text x="4225.0" y="615.0" font-size="10" fill="#595959" font-weight="400">in bridge tests</text>
<text x="4225.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<rect x="4618.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4649.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0053</text>
<rect x="4684.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4715.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0063</text>
<rect x="4750.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4781.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0550</text>
<rect x="4816.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4847.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1241</text>
<rect x="4882.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4913.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1671</text>
<rect x="4618.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4649.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1672</text>
<rect x="4684.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4715.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2027</text>
<rect x="4750.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4781.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3552</text>
<rect x="4816.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4847.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3564</text>
<rect x="4882.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4913.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3716</text>
<rect x="4618.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4649.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4058</text>
<rect x="4684.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4715.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4089</text>
<rect x="4750.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4781.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4201</text>
<rect x="4816.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4847.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4649</text>
<rect x="4882.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4913.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4650</text>
<rect x="4618.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4649.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4651</text>
<rect x="4684.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4715.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4652</text>
<rect x="4750.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4781.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4832</text>
<rect x="4816.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4847.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4833</text>
<rect x="4882.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4913.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5294</text>
<rect x="4618.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4649.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5301</text>
<rect x="4684.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4715.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5365</text>
<rect x="4750.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4781.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5686</text>
<rect x="4816.0" y="284.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="4847.0" y="296.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5903</text>
<g id="tg-f-T-0046">
<rect x="4618.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0046</text>
<foreignObject x="4772.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0046"></span></foreignObject>
<text x="4629.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Read Apple pages to confirm 24</text>
<text x="4629.0" y="447.0" font-size="10" fill="#595959" font-weight="400">device API facts</text>
<text x="4629.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-0047">
<rect x="4810.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4811.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4821.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-0047</text>
<foreignObject x="4964.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0047"></span></foreignObject>
<text x="4821.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Add the privacy strings for</text>
<text x="4821.0" y="447.0" font-size="10" fill="#595959" font-weight="400">location and motion</text>
<text x="4821.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-0543">
<rect x="4618.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-0543</text>
<foreignObject x="4772.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0543"></span></foreignObject>
<text x="4629.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Add limits to notification</text>
<text x="4629.0" y="531.0" font-size="10" fill="#595959" font-weight="400">scheduling</text>
<text x="4629.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-0703">
<rect x="4810.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4811.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4821.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-0703</text>
<foreignObject x="4964.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0703"></span></foreignObject>
<text x="4821.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Read time zone data in the</text>
<text x="4821.0" y="531.0" font-size="10" fill="#595959" font-weight="400">extension on a phone</text>
<text x="4821.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-3554">
<rect x="4618.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-3554</text>
<foreignObject x="4772.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3554"></span></foreignObject>
<text x="4629.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Tidy the time reserve's edge</text>
<text x="4629.0" y="615.0" font-size="10" fill="#595959" font-weight="400">cases and docs</text>
<text x="4629.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4834">
<rect x="4810.0" y="574.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4811.1" y="575.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4821.0" y="589.0" font-size="11" fill="#111111" font-weight="700">T-4834</text>
<foreignObject x="4964.0" y="574.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4834"></span></foreignObject>
<text x="4821.0" y="603.0" font-size="10" fill="#595959" font-weight="400">Cite the code that keeps no fix in</text>
<text x="4821.0" y="615.0" font-size="10" fill="#595959" font-weight="400">privacy sources</text>
<text x="4821.0" y="631.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-5850">
<rect x="4618.0" y="658.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="4619.1" y="659.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="4629.0" y="673.0" font-size="11" fill="#111111" font-weight="700">T-5850</text>
<foreignObject x="4772.0" y="658.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5850"></span></foreignObject>
<text x="4629.0" y="687.0" font-size="10" fill="#595959" font-weight="400">Second widget extension for</text>
<text x="4629.0" y="699.0" font-size="10" fill="#595959" font-weight="400">location widgets</text>
<text x="4629.0" y="715.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<rect x="5022.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5053.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3400</text>
<rect x="5088.0" y="196.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5119.0" y="208.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3820</text>
<rect x="5022.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5053.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3821</text>
<rect x="5088.0" y="218.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5119.0" y="230.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3823</text>
<rect x="5022.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5053.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4142</text>
<rect x="5088.0" y="240.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5119.0" y="252.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4311</text>
<rect x="5022.0" y="262.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="5053.0" y="274.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4312</text>
<g id="tg-f-T-3401">
<rect x="5022.0" y="406.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="5023.1" y="407.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="5033.0" y="421.0" font-size="11" fill="#111111" font-weight="700">T-3401</text>
<foreignObject x="5176.0" y="406.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3401"></span></foreignObject>
<text x="5033.0" y="435.0" font-size="10" fill="#595959" font-weight="400">Add a general web request call</text>
<text x="5033.0" y="447.0" font-size="10" fill="#595959" font-weight="400">and an OpenSSL check</text>
<text x="5033.0" y="463.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-3822">
<rect x="5022.0" y="490.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="5023.1" y="491.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="5033.0" y="505.0" font-size="11" fill="#111111" font-weight="700">T-3822</text>
<foreignObject x="5176.0" y="490.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3822"></span></foreignObject>
<text x="5033.0" y="519.0" font-size="10" fill="#595959" font-weight="400">Turn on the OpenSSL check in the</text>
<text x="5033.0" y="531.0" font-size="10" fill="#595959" font-weight="400">app build</text>
<text x="5033.0" y="547.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">NO ISSUE</text>
</g>
<g id="tg-f-T-4202">
<rect x="5022.0" y="852.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="5030.0" y="867.0" font-size="11" fill="#111111" font-weight="700">T-4202</text>
<foreignObject x="5176.0" y="852.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4202"></span></foreignObject>
<text x="5030.0" y="881.0" font-size="10" fill="#595959" font-weight="400">Strip OpenSSL from the app with</text>
<text x="5030.0" y="893.0" font-size="10" fill="#595959" font-weight="400">system https</text>
<text x="5030.0" y="909.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-3401"><text x="5063.6" y="909.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-3401</text></a>
</g>
<g id="tg-f-T-4203">
<rect x="5022.0" y="936.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="5030.0" y="951.0" font-size="11" fill="#111111" font-weight="700">T-4203</text>
<foreignObject x="5176.0" y="936.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4203"></span></foreignObject>
<text x="5030.0" y="965.0" font-size="10" fill="#595959" font-weight="400">Device test of every https host</text>
<text x="5030.0" y="977.0" font-size="10" fill="#595959" font-weight="400">we call</text>
<text x="5030.0" y="993.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-3401"><text x="5063.6" y="993.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-3401</text></a>
</g>
<g id="tg-f-T-3399">
<rect x="5022.0" y="1046.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="5030.0" y="1061.0" font-size="11" fill="#111111" font-weight="700">T-3399</text>
<foreignObject x="5176.0" y="1046.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3399"></span></foreignObject>
<text x="5030.0" y="1075.0" font-size="10" fill="#595959" font-weight="400">Add the Investors' encryption</text>
<text x="5030.0" y="1087.0" font-size="10" fill="#595959" font-weight="400">answer to the app's settings</text>
<text x="5030.0" y="1103.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4202"><text x="5063.6" y="1103.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4202</text></a>
</g>
<rect x="158.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4578</text>
<rect x="224.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4579</text>
<rect x="290.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="321.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5635</text>
<g id="tg-f-T-5640">
<rect x="158.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="159.1" y="2079.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-5640</text>
<foreignObject x="312.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5640"></span></foreignObject>
<text x="169.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Animated test widgets that find</text>
<text x="169.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">the timer method's limits</text>
<text x="169.0" y="2135.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-f-T-6330">
<rect x="350.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="351.1" y="2079.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-6330</text>
<foreignObject x="504.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6330"></span></foreignObject>
<text x="361.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Smoother animation widgets with</text>
<text x="361.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">a frame-rate setting</text>
<text x="361.0" y="2135.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-f-T-6400">
<rect x="158.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="159.1" y="2163.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-6400</text>
<foreignObject x="312.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6400"></span></foreignObject>
<text x="169.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Fix the review findings on the</text>
<text x="169.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">animation shapes</text>
<text x="169.0" y="2219.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-f-T-6408">
<rect x="350.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="351.1" y="2163.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-6408</text>
<foreignObject x="504.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6408"></span></foreignObject>
<text x="361.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Find a general way to play</text>
<text x="361.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">tap-started animations once</text>
<text x="361.0" y="2219.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-f-T-6412">
<rect x="158.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#1F4FA8" stroke-width="2.2"/>
<rect x="159.1" y="2247.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="169.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-6412</text>
<foreignObject x="312.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6412"></span></foreignObject>
<text x="169.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Play a widget animation once</text>
<text x="169.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">from a tap</text>
<text x="169.0" y="2303.0" font-size="8.5" fill="#1F4FA8" font-weight="700" letter-spacing="0.2">MAIN 2 · BUILDING</text>
</g>
<g id="tg-f-T-6484">
<rect x="350.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="351.1" y="2247.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="361.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-6484</text>
<foreignObject x="504.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6484"></span></foreignObject>
<text x="361.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Test the one-shot still, result and</text>
<text x="361.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">stack choice</text>
<text x="361.0" y="2303.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">IN HAND · EVAN'S 2 · BUILDING</text>
</g>
<g id="tg-f-T-5662"><g id="tg-f-T-5829"><g id="tg-f-T-5831"><g id="tg-f-T-6483"><g id="tg-f-T-6506"><title>T-5662, T-5829, T-5831, T-6483, T-6506</title>
<rect x="158.0" y="2692.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="166.0" y="2707.0" font-size="11" fill="#111111" font-weight="700">5 steps wait here</text>
<text x="166.0" y="2721.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-5640"><text x="193.6" y="2721.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5640</text></a>
<a href="#tg-f-T-6412"><text x="229.8" y="2721.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6412</text></a>
<text x="166.0" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5662</text>
<text x="202.1" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5829</text>
<text x="238.2" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5831</text>
<text x="274.4" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6483</text>
<text x="310.5" y="2762.0" font-size="8.5" fill="#595959" font-weight="600" letter-spacing="0.2">+1</text>
</g></g></g></g></g>
<g id="tg-f-T-5830">
<rect x="158.0" y="2802.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="166.0" y="2817.0" font-size="11" fill="#111111" font-weight="700">T-5830</text>
<foreignObject x="312.0" y="2802.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5830"></span></foreignObject>
<text x="166.0" y="2831.0" font-size="10" fill="#595959" font-weight="400">Pick animation frames or take</text>
<text x="166.0" y="2843.0" font-size="10" fill="#595959" font-weight="400">them from a video</text>
<text x="166.0" y="2859.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-4477"><text x="199.6" y="2859.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4477</text></a>
<a href="#tg-f-T-5640"><text x="235.7" y="2859.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5640</text></a>
</g>
<rect x="562.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0024</text>
<rect x="628.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0306</text>
<rect x="694.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0472</text>
<rect x="760.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1100</text>
<rect x="826.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3279</text>
<rect x="892.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="923.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3280</text>
<rect x="958.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="989.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3560</text>
<rect x="1024.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1055.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3783</text>
<rect x="562.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3814</text>
<rect x="628.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3899</text>
<rect x="694.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3900</text>
<rect x="760.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4043</text>
<rect x="826.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="857.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4088</text>
<rect x="892.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="923.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4239</text>
<rect x="958.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="989.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4302</text>
<rect x="1024.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1055.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4681</text>
<rect x="562.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="593.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4938</text>
<rect x="628.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="659.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5308</text>
<rect x="694.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="725.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5498</text>
<rect x="760.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="791.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5741</text>
<g id="tg-f-T-0245">
<rect x="562.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-0245</text>
<foreignObject x="716.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0245"></span></foreignObject>
<text x="570.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Cap the size of widget view trees</text>
</g>
<g id="tg-f-T-0590">
<rect x="754.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-0590</text>
<foreignObject x="908.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0590"></span></foreignObject>
<text x="762.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Test the widget extension's</text>
<text x="762.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">default widget choice</text>
</g>
<g id="tg-f-T-1181">
<rect x="946.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-1181</text>
<foreignObject x="1100.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1181"></span></foreignObject>
<text x="954.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Fix a held finding from the Pernille</text>
<text x="954.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">review</text>
</g>
<g id="tg-f-T-1284">
<rect x="562.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-1284</text>
<foreignObject x="716.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1284"></span></foreignObject>
<text x="570.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Test that unsafe links in tree</text>
<text x="570.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">views draw no link</text>
</g>
<g id="tg-f-T-1290">
<rect x="754.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-1290</text>
<foreignObject x="908.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1290"></span></foreignObject>
<text x="762.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Stop test runs rewriting</text>
<text x="762.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">time-based snapshot images</text>
</g>
<g id="tg-f-T-4590">
<rect x="946.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-4590</text>
<foreignObject x="1100.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4590"></span></foreignObject>
<text x="954.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Check widget sizes and label line</text>
<text x="954.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">breaks more strictly</text>
</g>
<g id="tg-f-T-5008">
<rect x="562.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-5008</text>
<foreignObject x="716.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5008"></span></foreignObject>
<text x="570.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Fold Cyrillic lookalikes before</text>
<text x="570.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">matching a widget token</text>
</g>
<g id="tg-f-T-5009">
<rect x="754.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-5009</text>
<foreignObject x="908.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5009"></span></foreignObject>
<text x="762.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Make the token test fail on a digit</text>
</g>
<g id="tg-f-T-5010">
<rect x="946.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-5010</text>
<foreignObject x="1100.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5010"></span></foreignObject>
<text x="954.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Give the live-text fixtures</text>
<text x="954.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">letters-only tokens</text>
</g>
<g id="tg-f-T-5020">
<rect x="562.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-5020</text>
<foreignObject x="716.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5020"></span></foreignObject>
<text x="570.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Test the first render's refusal of</text>
<text x="570.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">a run's stale time</text>
</g>
<g id="tg-f-T-5500">
<rect x="754.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-5500</text>
<foreignObject x="908.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5500"></span></foreignObject>
<text x="762.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Check every free premade's Home</text>
<text x="762.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">Screen colours</text>
<text x="762.0" y="2387.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-33 · T-6482</text>
<path d="M924.0,2406.0 L938.0,2392.0 L938.0,2402.0 Q938.0,2406.0 934.0,2406.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-5656">
<rect x="946.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-5656</text>
<foreignObject x="1100.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5656"></span></foreignObject>
<text x="954.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Review the let-go widget pass fix</text>
</g>
<g id="tg-f-T-6122">
<rect x="562.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-6122</text>
<foreignObject x="716.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6122"></span></foreignObject>
<text x="570.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Re-shoot the Toggle gallery pair</text>
<text x="570.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">after the dimmer track</text>
</g>
<g id="tg-f-T-6153">
<rect x="754.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="762.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-6153</text>
<foreignObject x="908.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6153"></span></foreignObject>
<text x="762.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Fix two Button fault checks that</text>
<text x="762.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">miss the code</text>
</g>
<g id="tg-f-T-6240">
<rect x="946.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="954.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-6240</text>
<foreignObject x="1100.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6240"></span></foreignObject>
<text x="954.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Decide the Tinted Toggle's on-off</text>
<text x="954.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">track contrast</text>
</g>
<g id="tg-f-T-1011">
<rect x="562.0" y="2692.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="570.0" y="2707.0" font-size="11" fill="#111111" font-weight="700">T-1011</text>
<foreignObject x="716.0" y="2692.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1011"></span></foreignObject>
<text x="570.0" y="2721.0" font-size="10" fill="#595959" font-weight="400">Make the Toggle widget test</text>
<text x="570.0" y="2733.0" font-size="10" fill="#595959" font-weight="400">actually check something</text>
<text x="570.0" y="2749.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-6240"><text x="603.6" y="2749.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6240</text></a>
</g>
<rect x="1158.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0675</text>
<rect x="1224.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0687</text>
<rect x="1290.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0696</text>
<rect x="1356.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0700</text>
<rect x="1422.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0972</text>
<rect x="1488.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1440</text>
<rect x="1554.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1457</text>
<rect x="1620.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1833</text>
<rect x="1158.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1972</text>
<rect x="1224.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2044</text>
<rect x="1290.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2046</text>
<rect x="1356.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2047</text>
<rect x="1422.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2097</text>
<rect x="1488.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2099</text>
<rect x="1554.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2260</text>
<rect x="1620.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2373</text>
<rect x="1158.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4032</text>
<rect x="1224.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4046</text>
<rect x="1290.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4049</text>
<rect x="1356.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4404</text>
<rect x="1422.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4405</text>
<rect x="1488.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4406</text>
<rect x="1554.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4415</text>
<rect x="1620.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4416</text>
<rect x="1158.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4417</text>
<rect x="1224.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4436</text>
<rect x="1290.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4586</text>
<rect x="1356.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4589</text>
<rect x="1422.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4633</text>
<rect x="1488.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4644</text>
<rect x="1554.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4656</text>
<rect x="1620.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4657</text>
<rect x="1158.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4658</text>
<rect x="1224.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4751</text>
<rect x="1290.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4772</text>
<rect x="1356.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4775</text>
<rect x="1422.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4804</text>
<rect x="1488.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4819</text>
<rect x="1554.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4821</text>
<rect x="1620.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4824</text>
<rect x="1158.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4837</text>
<rect x="1224.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5004</text>
<rect x="1290.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5007</text>
<rect x="1356.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5017</text>
<rect x="1422.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5018</text>
<rect x="1488.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5021</text>
<rect x="1554.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5022</text>
<rect x="1620.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5023</text>
<rect x="1158.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5058</text>
<rect x="1224.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5060</text>
<rect x="1290.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1321.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5061</text>
<rect x="1356.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1387.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5278</text>
<rect x="1422.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1453.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5279</text>
<rect x="1488.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1519.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5280</text>
<rect x="1554.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1585.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5540</text>
<rect x="1620.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1651.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6054</text>
<rect x="1158.0" y="1824.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1189.0" y="1836.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6062</text>
<rect x="1224.0" y="1824.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1255.0" y="1836.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6140</text>
<g id="tg-f-T-0678">
<rect x="1158.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-0678</text>
<foreignObject x="1312.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0678"></span></foreignObject>
<text x="1166.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Run the refresh button inside the</text>
<text x="1166.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">widget extension</text>
</g>
<g id="tg-f-T-0793">
<rect x="1350.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-0793</text>
<foreignObject x="1504.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0793"></span></foreignObject>
<text x="1358.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Add background refresh for</text>
<text x="1358.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">widgets in version 1.0</text>
</g>
<g id="tg-f-T-0956">
<rect x="1542.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-0956</text>
<foreignObject x="1696.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0956"></span></foreignObject>
<text x="1550.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Replay the widget tests with the</text>
<text x="1550.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">shipped Python layout</text>
</g>
<g id="tg-f-T-1033">
<rect x="1158.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-1033</text>
<foreignObject x="1312.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1033"></span></foreignObject>
<text x="1166.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Rewrite four stale tests after</text>
<text x="1166.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">the lock fix</text>
</g>
<g id="tg-f-T-1882">
<rect x="1350.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-1882</text>
<foreignObject x="1504.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1882"></span></foreignObject>
<text x="1358.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Count a fetch as good when the</text>
<text x="1358.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">data arrived</text>
</g>
<g id="tg-f-T-2021">
<rect x="1542.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-2021</text>
<foreignObject x="1696.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2021"></span></foreignObject>
<text x="1550.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Measure the widget time budget</text>
<text x="1550.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">before setting it</text>
</g>
<g id="tg-f-T-2912">
<rect x="1158.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-2912</text>
<foreignObject x="1312.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2912"></span></foreignObject>
<text x="1166.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Two small follow-ups from the</text>
<text x="1166.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">refresh-ask review</text>
</g>
<g id="tg-f-T-2938">
<rect x="1350.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-2938</text>
<foreignObject x="1504.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2938"></span></foreignObject>
<text x="1358.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Review the shared wait for the</text>
<text x="1358.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">widget burst</text>
</g>
<g id="tg-f-T-4280">
<rect x="1542.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-4280</text>
<foreignObject x="1696.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4280"></span></foreignObject>
<text x="1550.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Run each widget in the widget or</text>
<text x="1550.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">app by size</text>
</g>
<g id="tg-f-T-4433">
<rect x="1158.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-4433</text>
<foreignObject x="1312.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4433"></span></foreignObject>
<text x="1166.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Confirm the Lock Screen refresh</text>
<text x="1166.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">tap first</text>
</g>
<g id="tg-f-T-4435">
<rect x="1350.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-4435</text>
<foreignObject x="1504.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4435"></span></foreignObject>
<text x="1358.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Draw the wrapped refresh glyph</text>
<text x="1358.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">on both runtimes</text>
</g>
<g id="tg-f-T-4494">
<rect x="1542.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-4494</text>
<foreignObject x="1696.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4494"></span></foreignObject>
<text x="1550.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Prove widgets move to the app by</text>
<text x="1550.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">size</text>
</g>
<g id="tg-f-T-4632">
<rect x="1158.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-4632</text>
<foreignObject x="1312.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4632"></span></foreignObject>
<text x="1166.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Decide how many slow runs move a</text>
<text x="1166.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">widget</text>
</g>
<g id="tg-f-T-4836">
<rect x="1350.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-4836</text>
<foreignObject x="1504.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4836"></span></foreignObject>
<text x="1358.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Stop asking people to edit a file</text>
<text x="1358.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">they cannot make</text>
</g>
<g id="tg-f-T-5275">
<rect x="1542.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-5275</text>
<foreignObject x="1696.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5275"></span></foreignObject>
<text x="1550.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Have Maren review the send-time</text>
<text x="1550.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">console sentence</text>
</g>
<g id="tg-f-T-5276">
<rect x="1158.0" y="2498.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2513.0" font-size="11" fill="#111111" font-weight="700">T-5276</text>
<foreignObject x="1312.0" y="2498.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5276"></span></foreignObject>
<text x="1166.0" y="2527.0" font-size="10" fill="#595959" font-weight="400">Warm the send scan and pass its</text>
<text x="1166.0" y="2539.0" font-size="10" fill="#595959" font-weight="400">whole text</text>
</g>
<g id="tg-f-T-5843">
<rect x="1350.0" y="2498.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1358.0" y="2513.0" font-size="11" fill="#111111" font-weight="700">T-5843</text>
<foreignObject x="1504.0" y="2498.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5843"></span></foreignObject>
<text x="1358.0" y="2527.0" font-size="10" fill="#595959" font-weight="400">End the widget process only after</text>
<text x="1358.0" y="2539.0" font-size="10" fill="#595959" font-weight="400">widgets draw</text>
</g>
<g id="tg-f-T-5957">
<rect x="1542.0" y="2498.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1550.0" y="2513.0" font-size="11" fill="#111111" font-weight="700">T-5957</text>
<foreignObject x="1696.0" y="2498.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5957"></span></foreignObject>
<text x="1550.0" y="2527.0" font-size="10" fill="#595959" font-weight="400">Decide two open background</text>
<text x="1550.0" y="2539.0" font-size="10" fill="#595959" font-weight="400">refresh questions</text>
</g>
<g id="tg-f-T-6112">
<rect x="1158.0" y="2582.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1166.0" y="2597.0" font-size="11" fill="#111111" font-weight="700">T-6112</text>
<foreignObject x="1312.0" y="2582.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6112"></span></foreignObject>
<text x="1166.0" y="2611.0" font-size="10" fill="#595959" font-weight="400">Settle the four Lows of the stuck</text>
<text x="1166.0" y="2623.0" font-size="10" fill="#595959" font-weight="400">marker review</text>
</g>
<g id="tg-f-T-5522"><g id="tg-f-T-5820"><title>T-5522, T-5820</title>
<rect x="1158.0" y="2692.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1166.0" y="2707.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1166.0" y="2721.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-0680"><text x="1193.6" y="2721.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0680</text></a>
<a href="#tg-f-T-2943"><text x="1229.8" y="2721.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-2943</text></a>
<text x="1166.0" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5522</text>
<text x="1202.1" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-5820</text>
</g></g>
<rect x="1754.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1785.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0048</text>
<rect x="1820.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1851.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0198</text>
<rect x="1886.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1917.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1643</text>
<rect x="1952.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1983.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1677</text>
<rect x="2018.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2049.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1764</text>
<rect x="1754.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1785.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1765</text>
<rect x="1820.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1851.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2491</text>
<rect x="1886.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1917.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2492</text>
<rect x="1952.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1983.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2493</text>
<rect x="2018.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2049.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2497</text>
<rect x="1754.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1785.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2836</text>
<rect x="1820.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1851.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2841</text>
<rect x="1886.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1917.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3282</text>
<rect x="1952.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1983.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3294</text>
<rect x="2018.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2049.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3310</text>
<rect x="1754.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1785.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3758</text>
<rect x="1820.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1851.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3791</text>
<rect x="1886.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1917.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3792</text>
<rect x="1952.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1983.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3895</text>
<rect x="2018.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2049.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4076</text>
<rect x="1754.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1785.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4205</text>
<rect x="1820.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1851.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4244</text>
<rect x="1886.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1917.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4623</text>
<rect x="1952.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1983.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4800</text>
<rect x="2018.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2049.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4801</text>
<rect x="1754.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1785.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4802</text>
<rect x="1820.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1851.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5272</text>
<rect x="1886.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1917.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5672</text>
<g id="tg-f-T-1766">
<rect x="1754.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-1766</text>
<foreignObject x="1908.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-1766"></span></foreignObject>
<text x="1762.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Document the forging risk in the</text>
<text x="1762.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">widget runtime header</text>
</g>
<g id="tg-f-T-2232">
<rect x="1946.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-2232</text>
<foreignObject x="2100.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-2232"></span></foreignObject>
<text x="1954.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Make the peak memory figure</text>
<text x="1954.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">mean one thing</text>
</g>
<g id="tg-f-T-3291">
<rect x="1754.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-3291</text>
<foreignObject x="1908.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-3291"></span></foreignObject>
<text x="1762.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Mark failed widgets with the red</text>
<text x="1762.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">badge</text>
</g>
<g id="tg-f-T-5273">
<rect x="1946.0" y="2162.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="2177.0" font-size="11" fill="#111111" font-weight="700">T-5273</text>
<foreignObject x="2100.0" y="2162.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5273"></span></foreignObject>
<text x="1954.0" y="2191.0" font-size="10" fill="#595959" font-weight="400">Show the file changed note when</text>
<text x="1954.0" y="2203.0" font-size="10" fill="#595959" font-weight="400">the run's text differs</text>
</g>
<g id="tg-f-T-5438">
<rect x="1754.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-5438</text>
<foreignObject x="1908.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5438"></span></foreignObject>
<text x="1762.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Show recent runs and update</text>
<text x="1762.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">steps on failing widgets</text>
</g>
<g id="tg-f-T-5481">
<rect x="1946.0" y="2246.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="2261.0" font-size="11" fill="#111111" font-weight="700">T-5481</text>
<foreignObject x="2100.0" y="2246.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5481"></span></foreignObject>
<text x="1954.0" y="2275.0" font-size="10" fill="#595959" font-weight="400">Open the file a failing widget card</text>
<text x="1954.0" y="2287.0" font-size="10" fill="#595959" font-weight="400">names</text>
</g>
<g id="tg-f-T-5482">
<rect x="1754.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-5482</text>
<foreignObject x="1908.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5482"></span></foreignObject>
<text x="1762.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Redraw a widget when its run</text>
<text x="1762.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">starts failing</text>
</g>
<g id="tg-f-T-5851">
<rect x="1946.0" y="2330.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1954.0" y="2345.0" font-size="11" fill="#111111" font-weight="700">T-5851</text>
<foreignObject x="2100.0" y="2330.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5851"></span></foreignObject>
<text x="1954.0" y="2359.0" font-size="10" fill="#595959" font-weight="400">Close the three Lows from the</text>
<text x="1954.0" y="2371.0" font-size="10" fill="#595959" font-weight="400">forged-expiry review</text>
</g>
<g id="tg-f-T-5855">
<rect x="1754.0" y="2414.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1762.0" y="2429.0" font-size="11" fill="#111111" font-weight="700">T-5855</text>
<foreignObject x="1908.0" y="2414.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5855"></span></foreignObject>
<text x="1762.0" y="2443.0" font-size="10" fill="#595959" font-weight="400">Pin the lift card's button and</text>
<text x="1762.0" y="2455.0" font-size="10" fill="#595959" font-weight="400">word its refusal</text>
</g>
<g id="tg-f-T-6458"><g id="tg-f-T-6459"><title>T-6458, T-6459</title>
<rect x="1754.0" y="2692.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1762.0" y="2707.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1762.0" y="2721.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-5273"><text x="1789.6" y="2721.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5273</text></a>
<a href="#tg-f-T-5481"><text x="1825.8" y="2721.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-5481</text></a>
<text x="1762.0" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6458</text>
<text x="1798.1" y="2762.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6459</text>
</g></g>
<rect x="2158.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2551</text>
<rect x="2224.0" y="1670.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1682.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3664</text>
<rect x="2158.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3674</text>
<rect x="2224.0" y="1692.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1704.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3675</text>
<rect x="2158.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3688</text>
<rect x="2224.0" y="1714.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1726.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3764</text>
<rect x="2158.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3765</text>
<rect x="2224.0" y="1736.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1748.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3766</text>
<rect x="2158.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3847</text>
<rect x="2224.0" y="1758.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1770.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3848</text>
<rect x="2158.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3849</text>
<rect x="2224.0" y="1780.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1792.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3852</text>
<rect x="2158.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-3970</text>
<rect x="2224.0" y="1802.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1814.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4020</text>
<rect x="2158.0" y="1824.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1836.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4068</text>
<rect x="2224.0" y="1824.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1836.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4220</text>
<rect x="2158.0" y="1846.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1858.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4570</text>
<rect x="2224.0" y="1846.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1858.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4575</text>
<rect x="2158.0" y="1868.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1880.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4576</text>
<rect x="2224.0" y="1868.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1880.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4581</text>
<rect x="2158.0" y="1890.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1902.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4582</text>
<rect x="2224.0" y="1890.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1902.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4615</text>
<rect x="2158.0" y="1912.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1924.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4679</text>
<rect x="2224.0" y="1912.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1924.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4906</text>
<rect x="2158.0" y="1934.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1946.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5016</text>
<rect x="2224.0" y="1934.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1946.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5268</text>
<rect x="2158.0" y="1956.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1968.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5283</text>
<rect x="2224.0" y="1956.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1968.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5284</text>
<rect x="2158.0" y="1978.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="1990.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5285</text>
<rect x="2224.0" y="1978.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="1990.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5314</text>
<rect x="2158.0" y="2000.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="2012.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5633</text>
<rect x="2224.0" y="2000.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="2012.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5898</text>
<rect x="2158.0" y="2022.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="2034.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5904</text>
<rect x="2224.0" y="2022.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2255.0" y="2034.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5908</text>
<rect x="2158.0" y="2044.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="2189.0" y="2056.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5921</text>
<g id="tg-f-T-4638">
<rect x="2158.0" y="2078.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="2166.0" y="2093.0" font-size="11" fill="#111111" font-weight="700">T-4638</text>
<foreignObject x="2312.0" y="2078.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4638"></span></foreignObject>
<text x="2166.0" y="2107.0" font-size="10" fill="#595959" font-weight="400">Time the script-widget tap's file</text>
<text x="2166.0" y="2119.0" font-size="10" fill="#595959" font-weight="400">scan on a large library</text>
</g>
<g id="tg-f-T-5978">
<rect x="2158.0" y="2692.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1"/>
<text x="2166.0" y="2707.0" font-size="11" fill="#111111" font-weight="700">T-5978</text>
<foreignObject x="2312.0" y="2692.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5978"></span></foreignObject>
<text x="2166.0" y="2721.0" font-size="10" fill="#595959" font-weight="400">Send a tap outside launcher app</text>
<text x="2166.0" y="2733.0" font-size="10" fill="#595959" font-weight="400">boxes to Launcher Apps</text>
<text x="2166.0" y="2749.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEEDS</text>
<a href="#tg-f-T-3107"><text x="2199.6" y="2749.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-3107</text></a>
</g>
<rect x="158.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0043</text>
<rect x="224.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0212</text>
<rect x="158.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0213</text>
<rect x="224.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0289</text>
<rect x="158.0" y="3179.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3191.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0299</text>
<rect x="224.0" y="3179.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3191.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0422</text>
<rect x="158.0" y="3201.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3213.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0553</text>
<rect x="224.0" y="3201.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3213.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0631</text>
<rect x="158.0" y="3223.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3235.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0801</text>
<rect x="224.0" y="3223.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3235.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5435</text>
<rect x="158.0" y="3245.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3257.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5463</text>
<rect x="224.0" y="3245.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3257.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5480</text>
<rect x="158.0" y="3267.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3279.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5513</text>
<rect x="224.0" y="3267.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3279.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5638</text>
<rect x="158.0" y="3289.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3301.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5685</text>
<rect x="224.0" y="3289.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3301.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5897</text>
<rect x="158.0" y="3311.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="189.0" y="3323.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5933</text>
<rect x="224.0" y="3311.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="255.0" y="3323.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-6393</text>
<g id="tg-f-T-5086">
<rect x="370.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="371.1" y="3346.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="381.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-5086</text>
<foreignObject x="524.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5086"></span></foreignObject>
<text x="381.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Clear cibuildwheel's last offline</text>
<text x="381.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">build blockers</text>
<text x="381.0" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-4192"><text x="423.1" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-4192</text></a>
<text x="459.2" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="381.0" y="3415.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 2</text>
<path d="M540.0,3421.0 L554.0,3407.0 L554.0,3417.0 Q554.0,3421.0 550.0,3421.0 z" fill="#111111"/>
</g>
<rect x="606.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="637.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0725</text>
<rect x="672.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="703.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0749</text>
<rect x="738.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="769.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0892</text>
<rect x="804.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="835.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0906</text>
<rect x="870.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="901.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0976</text>
<rect x="606.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="637.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1242</text>
<rect x="672.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="703.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1652</text>
<rect x="738.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="769.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-1905</text>
<rect x="804.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="835.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2154</text>
<rect x="870.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="901.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2155</text>
<rect x="606.0" y="3179.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="637.0" y="3191.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4022</text>
<rect x="672.0" y="3179.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="703.0" y="3191.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4024</text>
<rect x="738.0" y="3179.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="769.0" y="3191.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4040</text>
<g id="tg-f-T-0510">
<rect x="606.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-0510</text>
<foreignObject x="760.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0510"></span></foreignObject>
<text x="614.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Save widget scripts where</text>
<text x="614.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">Shortcuts expects them</text>
</g>
<g id="tg-f-T-0790">
<rect x="798.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-0790</text>
<foreignObject x="952.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0790"></span></foreignObject>
<text x="806.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">List saved scripts in the</text>
<text x="806.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">Shortcuts run picker</text>
</g>
<g id="tg-f-T-0866">
<rect x="606.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-0866</text>
<foreignObject x="760.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0866"></span></foreignObject>
<text x="614.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Tell people when a sibling file</text>
<text x="614.0" y="3470.0" font-size="10" fill="#595959" font-weight="400">leaves widgets stale</text>
</g>
<g id="tg-f-T-0893">
<rect x="798.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-0893</text>
<foreignObject x="952.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0893"></span></foreignObject>
<text x="806.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Fix three small widget card faults</text>
</g>
<g id="tg-f-T-4588">
<rect x="606.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-4588</text>
<foreignObject x="760.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4588"></span></foreignObject>
<text x="614.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Hold the New widget id in the</text>
<text x="614.0" y="3554.0" font-size="10" fill="#595959" font-weight="400">widget library too</text>
</g>
<g id="tg-f-T-4654">
<rect x="798.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-4654</text>
<foreignObject x="952.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4654"></span></foreignObject>
<text x="806.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Say true things when a Shortcut's</text>
<text x="806.0" y="3554.0" font-size="10" fill="#595959" font-weight="400">premade is held back</text>
</g>
<g id="tg-f-T-4893">
<rect x="606.0" y="3597.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="3612.0" font-size="11" fill="#111111" font-weight="700">T-4893</text>
<foreignObject x="760.0" y="3597.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4893"></span></foreignObject>
<text x="614.0" y="3626.0" font-size="10" fill="#595959" font-weight="400">Count the Shortcut's Pro check</text>
<text x="614.0" y="3638.0" font-size="10" fill="#595959" font-weight="400">against its run time</text>
</g>
<g id="tg-f-T-5310">
<rect x="798.0" y="3597.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="3612.0" font-size="11" fill="#111111" font-weight="700">T-5310</text>
<foreignObject x="952.0" y="3597.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5310"></span></foreignObject>
<text x="806.0" y="3626.0" font-size="10" fill="#595959" font-weight="400">Keep the recipe drawings honestly</text>
</g>
<g id="tg-f-T-5634">
<rect x="606.0" y="3681.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="3696.0" font-size="11" fill="#111111" font-weight="700">T-5634</text>
<foreignObject x="760.0" y="3681.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5634"></span></foreignObject>
<text x="614.0" y="3710.0" font-size="10" fill="#595959" font-weight="400">Retry a refused widget send at</text>
<text x="614.0" y="3722.0" font-size="10" fill="#595959" font-weight="400">the project boundary</text>
</g>
<g id="tg-f-T-5684">
<rect x="798.0" y="3681.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="806.0" y="3696.0" font-size="11" fill="#111111" font-weight="700">T-5684</text>
<foreignObject x="952.0" y="3681.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5684"></span></foreignObject>
<text x="806.0" y="3710.0" font-size="10" fill="#595959" font-weight="400">Review the import main warning</text>
<text x="806.0" y="3722.0" font-size="10" fill="#595959" font-weight="400">in the console</text>
</g>
<g id="tg-f-T-5930">
<rect x="606.0" y="3765.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="614.0" y="3780.0" font-size="11" fill="#111111" font-weight="700">T-5930</text>
<foreignObject x="760.0" y="3765.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5930"></span></foreignObject>
<text x="614.0" y="3794.0" font-size="10" fill="#595959" font-weight="400">Fix the failed MacBook job for</text>
<text x="614.0" y="3806.0" font-size="10" fill="#595959" font-weight="400">AcknowledgementsUITests</text>
<text x="614.0" y="3822.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-281 · T-6482</text>
<path d="M776.0,3841.0 L790.0,3827.0 L790.0,3837.0 Q790.0,3841.0 786.0,3841.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-4894"><g id="tg-f-T-6032"><title>T-4894, T-6032</title>
<rect x="606.0" y="3875.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="614.0" y="3890.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="614.0" y="3904.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-4588"><text x="641.6" y="3904.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4588</text></a>
<a href="#tg-f-T-4654"><text x="677.8" y="3904.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4654</text></a>
<text x="614.0" y="3945.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4894</text>
<text x="650.1" y="3945.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6032</text>
</g></g>
<g id="tg-f-T-6446">
<rect x="1010.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#0B6563" stroke-width="2.2"/>
<rect x="1011.1" y="3346.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1021.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-6446</text>
<foreignObject x="1164.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6446"></span></foreignObject>
<text x="1021.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Free the old key row after a look</text>
<text x="1021.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">change</text>
<text x="1021.0" y="3402.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1 · BUILDING</text>
<text x="1021.0" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">HOLDS</text>
<a href="#tg-f-T-0192"><text x="1054.6" y="3415.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0192</text></a>
<a href="#tg-f-T-0389"><text x="1090.7" y="3415.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0389</text></a>
<a href="#tg-f-T-0588"><text x="1126.8" y="3415.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0588</text></a>
<text x="1163.0" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+16</text>
<path d="M1180.0,3421.0 L1194.0,3407.0 L1194.0,3417.0 Q1194.0,3421.0 1190.0,3421.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6501">
<rect x="1202.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#D9EFDF" stroke="#8A2C7A" stroke-width="2.2"/>
<rect x="1203.1" y="3346.1" width="5.0" height="73.8" rx="2" fill="#1D7442" stroke="none" stroke-width="1"/>
<text x="1213.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-6501</text>
<foreignObject x="1356.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6501"></span></foreignObject>
<text x="1213.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Picture the key row as a plain</text>
<text x="1213.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">view</text>
<text x="1213.0" y="3402.0" font-size="8.5" fill="#8A2C7A" font-weight="700" letter-spacing="0.2">EVAN'S 1 · BUILDING</text>
<text x="1213.0" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">HOLDS</text>
<a href="#tg-f-T-0192"><text x="1246.6" y="3415.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0192</text></a>
<a href="#tg-f-T-0389"><text x="1282.7" y="3415.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0389</text></a>
<a href="#tg-f-T-0588"><text x="1318.8" y="3415.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-0588</text></a>
<text x="1355.0" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+14</text>
<path d="M1372.0,3421.0 L1386.0,3407.0 L1386.0,3417.0 Q1386.0,3421.0 1382.0,3421.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6442">
<rect x="1010.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1018.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-6442</text>
<foreignObject x="1164.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6442"></span></foreignObject>
<text x="1018.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Stop listing a moved widget at</text>
<text x="1018.0" y="3470.0" font-size="10" fill="#595959" font-weight="400">another project's folder</text>
<text x="1018.0" y="3486.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4192 · T-6482</text>
<path d="M1180.0,3505.0 L1194.0,3491.0 L1194.0,3501.0 Q1194.0,3505.0 1190.0,3505.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6542">
<rect x="1202.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FFFFFF" stroke="#8B8B89" stroke-width="1"/>
<text x="1210.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-6542</text>
<foreignObject x="1356.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6542"></span></foreignObject>
<text x="1210.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Find a moved orphan's folder by</text>
<text x="1210.0" y="3470.0" font-size="10" fill="#595959" font-weight="400">its id first</text>
<text x="1210.0" y="3486.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: T-4192 · T-6482</text>
<path d="M1372.0,3505.0 L1386.0,3491.0 L1386.0,3501.0 Q1386.0,3505.0 1382.0,3505.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6315">
<rect x="1010.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1011.1" y="3514.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1021.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-6315</text>
<foreignObject x="1164.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6315"></span></foreignObject>
<text x="1021.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Tidy the editor look after the</text>
<text x="1021.0" y="3554.0" font-size="10" fill="#595959" font-weight="400">Swiss fixes</text>
<text x="1021.0" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1063.1" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1099.2" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1021.0" y="3583.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<path d="M1180.0,3589.0 L1194.0,3575.0 L1194.0,3585.0 Q1194.0,3589.0 1190.0,3589.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6338">
<rect x="1202.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1203.1" y="3514.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1213.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-6338</text>
<foreignObject x="1356.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6338"></span></foreignObject>
<text x="1213.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Test the editor look change</text>
<text x="1213.0" y="3554.0" font-size="10" fill="#595959" font-weight="400">through SwiftUI</text>
<text x="1213.0" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1255.1" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1291.2" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1213.0" y="3583.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<path d="M1372.0,3589.0 L1386.0,3575.0 L1386.0,3585.0 Q1386.0,3589.0 1382.0,3589.0 z" fill="#111111"/>
</g>
<g id="tg-f-T-6236">
<rect x="1010.0" y="3597.0" width="184.0" height="76.0" rx="4" fill="#F8D9D5" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1011.1" y="3598.1" width="5.0" height="73.8" rx="2" fill="#C8281D" stroke="none" stroke-width="1"/>
<text x="1021.0" y="3612.0" font-size="11" fill="#111111" font-weight="700">T-6236</text>
<foreignObject x="1164.0" y="3597.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6236"></span></foreignObject>
<text x="1021.0" y="3626.0" font-size="10" fill="#595959" font-weight="400">Fix the Swiss review's findings</text>
<text x="1021.0" y="3654.0" font-size="8.5" fill="#A70201" font-weight="700" letter-spacing="0.2">#405</text>
<text x="1021.0" y="3667.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">RECORD: F-339 · T-6482</text>
<path d="M1180.0,3673.0 L1194.0,3659.0 L1194.0,3669.0 Q1194.0,3673.0 1190.0,3673.0 z" fill="#111111"/>
</g>
<rect x="1414.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1445.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-0656</text>
<rect x="1480.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1511.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2261</text>
<rect x="1546.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1577.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2512</text>
<rect x="1612.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1643.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2513</text>
<rect x="1678.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1709.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2869</text>
<rect x="1744.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1775.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-2870</text>
<rect x="1810.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1841.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4048</text>
<rect x="1876.0" y="3135.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1907.0" y="3147.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4256</text>
<rect x="1414.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1445.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4292</text>
<rect x="1480.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1511.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4662</text>
<rect x="1546.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1577.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4874</text>
<rect x="1612.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1643.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-4875</text>
<rect x="1678.0" y="3157.0" width="62.0" height="18.0" rx="3" fill="#F1F1EF" stroke="#D6D6D3" stroke-width="1"/>
<text x="1709.0" y="3169.5" font-size="9.5" fill="#6B6B69" font-weight="600" text-anchor="middle">✓ T-5325</text>
<g id="tg-f-T-0192">
<rect x="1414.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="3346.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-0192</text>
<foreignObject x="1568.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0192"></span></foreignObject>
<text x="1425.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Add the editor preview pane</text>
<text x="1425.0" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1467.1" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="3415.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-0389">
<rect x="1606.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="3346.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-0389</text>
<foreignObject x="1760.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0389"></span></foreignObject>
<text x="1617.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Show a folded traceback with</text>
<text x="1617.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">tappable frames</text>
<text x="1617.0" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1659.1" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="3415.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-0588">
<rect x="1798.0" y="3345.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="3346.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="3360.0" font-size="11" fill="#111111" font-weight="700">T-0588</text>
<foreignObject x="1952.0" y="3345.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0588"></span></foreignObject>
<text x="1809.0" y="3374.0" font-size="10" fill="#595959" font-weight="400">Test the on-screen keyboard's</text>
<text x="1809.0" y="3386.0" font-size="10" fill="#595959" font-weight="400">delete key</text>
<text x="1809.0" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1851.1" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="3402.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="3415.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="3415.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-0630">
<rect x="1414.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="3430.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-0630</text>
<foreignObject x="1568.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0630"></span></foreignObject>
<text x="1425.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Add alternates to the quote key in</text>
<text x="1425.0" y="3470.0" font-size="10" fill="#595959" font-weight="400">the key row</text>
<text x="1425.0" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1467.1" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="3499.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="3499.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-0635">
<rect x="1606.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="3430.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-0635</text>
<foreignObject x="1760.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0635"></span></foreignObject>
<text x="1617.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Tint editor search matches</text>
<text x="1617.0" y="3470.0" font-size="10" fill="#595959" font-weight="400">amber</text>
<text x="1617.0" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1659.1" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="3499.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="3499.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-0863">
<rect x="1798.0" y="3429.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="3430.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="3444.0" font-size="11" fill="#111111" font-weight="700">T-0863</text>
<foreignObject x="1952.0" y="3429.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-0863"></span></foreignObject>
<text x="1809.0" y="3458.0" font-size="10" fill="#595959" font-weight="400">Fix a 2,000-line file picture test</text>
<text x="1809.0" y="3470.0" font-size="10" fill="#595959" font-weight="400">failing palette check</text>
<text x="1809.0" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1851.1" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="3486.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="3499.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="3499.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-4257">
<rect x="1414.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="3514.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-4257</text>
<foreignObject x="1568.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4257"></span></foreignObject>
<text x="1425.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Show problem words beside the</text>
<text x="1425.0" y="3554.0" font-size="10" fill="#595959" font-weight="400">marked line</text>
<text x="1425.0" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1467.1" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="3583.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="3583.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-4290">
<rect x="1606.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="3514.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-4290</text>
<foreignObject x="1760.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4290"></span></foreignObject>
<text x="1617.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Measure the list text inset per</text>
<text x="1617.0" y="3554.0" font-size="10" fill="#595959" font-weight="400">size</text>
<text x="1617.0" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1659.1" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="3583.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="3583.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-4291">
<rect x="1798.0" y="3513.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="3514.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="3528.0" font-size="11" fill="#111111" font-weight="700">T-4291</text>
<foreignObject x="1952.0" y="3513.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4291"></span></foreignObject>
<text x="1809.0" y="3542.0" font-size="10" fill="#595959" font-weight="400">Prove AX rows grow to fit</text>
<text x="1809.0" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1851.1" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="3570.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="3583.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="3583.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-4592">
<rect x="1414.0" y="3597.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="3598.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="3612.0" font-size="11" fill="#111111" font-weight="700">T-4592</text>
<foreignObject x="1568.0" y="3597.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-4592"></span></foreignObject>
<text x="1425.0" y="3626.0" font-size="10" fill="#595959" font-weight="400">Fix two stale comments about</text>
<text x="1425.0" y="3638.0" font-size="10" fill="#595959" font-weight="400">the editor bench appearance</text>
<text x="1425.0" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1467.1" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="3667.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="3667.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-5093">
<rect x="1606.0" y="3597.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="3598.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="3612.0" font-size="11" fill="#111111" font-weight="700">T-5093</text>
<foreignObject x="1760.0" y="3597.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5093"></span></foreignObject>
<text x="1617.0" y="3626.0" font-size="10" fill="#595959" font-weight="400">Tap a wrapped long word at the</text>
<text x="1617.0" y="3638.0" font-size="10" fill="#595959" font-weight="400">largest text</text>
<text x="1617.0" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1659.1" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="3667.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="3667.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-5326">
<rect x="1798.0" y="3597.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="3598.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="3612.0" font-size="11" fill="#111111" font-weight="700">T-5326</text>
<foreignObject x="1952.0" y="3597.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5326"></span></foreignObject>
<text x="1809.0" y="3626.0" font-size="10" fill="#595959" font-weight="400">Clamp the restored editor scroll</text>
<text x="1809.0" y="3638.0" font-size="10" fill="#595959" font-weight="400">and record failure reasons</text>
<text x="1809.0" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1851.1" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="3654.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="3667.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="3667.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-5806">
<rect x="1414.0" y="3681.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="3682.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="3696.0" font-size="11" fill="#111111" font-weight="700">T-5806</text>
<foreignObject x="1568.0" y="3681.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5806"></span></foreignObject>
<text x="1425.0" y="3710.0" font-size="10" fill="#595959" font-weight="400">Close the editor warnings and</text>
<text x="1425.0" y="3722.0" font-size="10" fill="#595959" font-weight="400">stub gaps</text>
<text x="1425.0" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1467.1" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="3751.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="3751.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-5827">
<rect x="1606.0" y="3681.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="3682.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="3696.0" font-size="11" fill="#111111" font-weight="700">T-5827</text>
<foreignObject x="1760.0" y="3681.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-5827"></span></foreignObject>
<text x="1617.0" y="3710.0" font-size="10" fill="#595959" font-weight="400">Keep the problem lens out of the</text>
<text x="1617.0" y="3722.0" font-size="10" fill="#595959" font-weight="400">way</text>
<text x="1617.0" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1659.1" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="3751.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="3751.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-6076">
<rect x="1798.0" y="3681.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1799.1" y="3682.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1809.0" y="3696.0" font-size="11" fill="#111111" font-weight="700">T-6076</text>
<foreignObject x="1952.0" y="3681.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6076"></span></foreignObject>
<text x="1809.0" y="3710.0" font-size="10" fill="#595959" font-weight="400">Open and close the console, and</text>
<text x="1809.0" y="3722.0" font-size="10" fill="#595959" font-weight="400">zoom the code</text>
<text x="1809.0" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1851.1" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1887.2" y="3738.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1809.0" y="3751.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1867.1" y="3751.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-6077">
<rect x="1414.0" y="3765.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1415.1" y="3766.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1425.0" y="3780.0" font-size="11" fill="#111111" font-weight="700">T-6077</text>
<foreignObject x="1568.0" y="3765.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6077"></span></foreignObject>
<text x="1425.0" y="3794.0" font-size="10" fill="#595959" font-weight="400">Give each project its own console</text>
<text x="1425.0" y="3822.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1467.1" y="3822.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1503.2" y="3822.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1425.0" y="3835.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1483.1" y="3835.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-6078">
<rect x="1606.0" y="3765.0" width="184.0" height="76.0" rx="4" fill="#FBEBB0" stroke="#D6D6D3" stroke-width="1"/>
<rect x="1607.1" y="3766.1" width="5.0" height="73.8" rx="2" fill="#B07A00" stroke="none" stroke-width="1"/>
<text x="1617.0" y="3780.0" font-size="11" fill="#111111" font-weight="700">T-6078</text>
<foreignObject x="1760.0" y="3765.0" width="30" height="30"><span xmlns="http://www.w3.org/1999/xhtml" class="tg-star" data-star="T-6078"></span></foreignObject>
<text x="1617.0" y="3794.0" font-size="10" fill="#595959" font-weight="400">Preview a Page in the editor when</text>
<text x="1617.0" y="3806.0" font-size="10" fill="#595959" font-weight="400">its file runs</text>
<text x="1617.0" y="3822.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">HELD BY</text>
<a href="#tg-f-T-6446"><text x="1659.1" y="3822.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">T-6446</text></a>
<text x="1695.2" y="3822.0" font-size="8.5" fill="#6E4E00" font-weight="700" letter-spacing="0.2">· BUILDING</text>
<text x="1617.0" y="3835.0" font-size="8.5" fill="#0B6563" font-weight="700" letter-spacing="0.2">JEREMY'S 1</text>
<text x="1675.1" y="3835.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">+1 MORE</text>
</g>
<g id="tg-f-T-4281"><g id="tg-f-T-6091"><title>T-4281, T-6091</title>
<rect x="1414.0" y="3875.0" width="184.0" height="76.0" rx="4" fill="#F1F1EF" stroke="#8B8B89" stroke-width="1" stroke-dasharray="3 2"/>
<text x="1422.0" y="3890.0" font-size="11" fill="#111111" font-weight="700">2 steps wait here</text>
<text x="1422.0" y="3904.0" font-size="8.5" fill="#595959" font-weight="700" letter-spacing="0.2">NEED</text>
<a href="#tg-f-T-4280"><text x="1449.6" y="3904.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-4280</text></a>
<a href="#tg-f-T-6076"><text x="1485.8" y="3904.0" font-size="8.5" fill="#111111" font-weight="700" letter-spacing="0.2">T-6076</text></a>
<text x="1422.0" y="3945.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-4281</text>
<text x="1458.1" y="3945.0" font-size="8.5" fill="#6B6B69" font-weight="600" letter-spacing="0.2">T-6091</text>
</g></g></svg></figure></div>
<details class="tg-list"><summary>The top row as a list</summary><h3>Being built (27)</h3><ul><li><code>T-2987</code> Turn on the approved Pro flags and themes · <b>IN HAND · MAIN 1 · BUILDING</b> · T-4190</li><li><code>T-2988</code> Finish the editor theme picker on the Pro screen · <b>IN HAND · MAIN 1 · BUILDING</b> · T-4190</li><li><code>T-4672</code> Plan the 1.0 showcase premades · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-4688</code> Build a Developer mode for testing Pro · <b>IN HAND · MAIN 1 · BUILDING</b> · T-4190</li><li><code>T-4713</code> Add a star-history line to the GitHub premade · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-4794</code> Show background refresh on the Pro screen only when built · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-4797</code> Name the Sky premade&#x27;s almanac source and its cost · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-4799</code> Correct two citations in the showcase premades plan · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-5050</code> Send the Developer mode build for a phone check · <b>IN HAND · MAIN 1 · BUILDING</b> · T-4190</li><li><code>T-5494</code> Give Day phases one way to fetch train times · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-5495</code> Make the Day phases Gallery claim always true · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-5496</code> Carry the Day phases refresh hedges into s0 and s9 · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-5497</code> Note how train data can reach the widget intact · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-5503</code> Make the run design let Pro-tagged premades draw for everyo… · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-5631</code> Review the step 9 test fixes · <b>IN HAND · MAIN 1 · BUILDING</b> · T-4190</li><li><code>T-5640</code> Animated test widgets that find the timer method&#x27;s limits · <b>IN HAND · EVAN&#x27;S 2 · BUILDING</b> · T-5797</li><li><code>T-5742</code> Review the slow store check fix for tester widgets · <b>IN HAND · MAIN 1 · BUILDING</b> · T-4190</li><li><code>T-5816</code> Give every premade and test widget a refresh button · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-6058</code> Check a site address when the Page saves · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-6330</code> Smoother animation widgets with a frame-rate setting · <b>IN HAND · EVAN&#x27;S 2 · BUILDING</b> · T-5797</li><li><code>T-6385</code> Add a dice and coin flip premade · <b>IN HAND · MAIN 2 · BUILDING</b> · T-5795</li><li><code>T-6400</code> Fix the review findings on the animation shapes · <b>IN HAND · EVAN&#x27;S 2 · BUILDING</b> · T-5797</li><li><code>T-6408</code> Find a general way to play tap-started animations once · <b>IN HAND · EVAN&#x27;S 2 · BUILDING</b> · T-5797</li><li><code>T-6412</code> Play a widget animation once from a tap · <b>MAIN 2 · BUILDING</b> · T-5797</li><li><code>T-6446</code> Free the old key row after a look change · <b>JEREMY&#x27;S 1 · BUILDING</b> · holds T-0192, T-0389, T-0588, T-0630, T-0635, T-0863, T-4257, T-4290, T-4291, T-4592, T-5093, T-5326, T-5806, T-5827, T-6076, T-6077, T-6078, T-6315, T-6338</li><li><code>T-6484</code> Test the one-shot still, result and stack choice · <b>IN HAND · EVAN&#x27;S 2 · BUILDING</b> · T-5797</li><li><code>T-6501</code> Picture the key row as a plain view · <b>EVAN&#x27;S 1 · BUILDING</b> · holds T-0192, T-0389, T-0588, T-0630, T-0635, T-0863, T-4257, T-4290, T-4291, T-4592, T-5093, T-5326, T-5806, T-5827, T-6076, T-6077, T-6078</li></ul><h3>Can&#x27;t start: files held (28)</h3><ul><li><code>T-0192</code> Add the editor preview pane · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-0337</code> Confirm the revenue memo&#x27;s facts from Apple pages · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-0389</code> Show a folded traceback with tappable frames · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-0556</code> Take the app pictures that were missing · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-0588</code> Test the on-screen keyboard&#x27;s delete key · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-0630</code> Add alternates to the quote key in the key row · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-0635</code> Tint editor search matches amber · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-0788</code> Do the final sweep of launch posts and press kit · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-0863</code> Fix a 2,000-line file picture test failing palette check · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-2943</code> Send up the gate build and confirm it stays internal · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-3081</code> Add the Python frameworks&#x27; debug symbols to test builds · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-4257</code> Show problem words beside the marked line · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-4290</code> Measure the list text inset per size · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-4291</code> Prove AX rows grow to fit · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-4592</code> Fix two stale comments about the editor bench appearance · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-5086</code> Clear cibuildwheel&#x27;s last offline build blockers · <b>HELD BY T-4192 · BUILDING</b></li><li><code>T-5093</code> Tap a wrapped long word at the largest text · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-5305</code> Cancelled tap row and steady lock wait clock · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-5326</code> Clamp the restored editor scroll and record failure reasons · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-5806</code> Close the editor warnings and stub gaps · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-5827</code> Keep the problem lens out of the way · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-5952</code> Give the Projects screen one background · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-6076</code> Open and close the console, and zoom the code · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-6077</code> Give each project its own console · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-6078</code> Preview a Page in the editor when its file runs · <b>HELD BY T-6446 · BUILDING +1</b> · T-4186</li><li><code>T-6267</code> Tidy the tap clock tests and s7 row wording · <b>HELD BY T-4192 · BUILDING</b> · T-4193</li><li><code>T-6315</code> Tidy the editor look after the Swiss fixes · <b>HELD BY T-6446 · BUILDING</b></li><li><code>T-6338</code> Test the editor look change through SwiftUI · <b>HELD BY T-6446 · BUILDING</b></li></ul><h3>Held (36)</h3><ul><li><code>T-0046</code> Read Apple pages to confirm 24 device API facts · <b>NO ISSUE</b> · T-4188</li><li><code>T-0047</code> Add the privacy strings for location and motion · <b>NO ISSUE</b> · T-4188</li><li><code>T-0392</code> Move test sources into fixture files · <b>NO ISSUE</b> · T-4187</li><li><code>T-0447</code> Show native prompts when a script asks the user · <b>NO ISSUE</b> · T-4187</li><li><code>T-0479</code> Check VoiceOver and text size on a real iPhone · <b>#414</b> · T-4191</li><li><code>T-0518</code> Draw the idle console input bar when ready · <b>NO ISSUE</b> · T-4187</li><li><code>T-0543</code> Add limits to notification scheduling · <b>NO ISSUE</b> · T-4188</li><li><code>T-0703</code> Read time zone data in the extension on a phone · <b>NO ISSUE</b> · T-4188</li><li><code>T-0894</code> Check the widget card at large text sizes · <b>#414</b> · T-4191</li><li><code>T-1216</code> Ask Investors for App Store Connect contact details · <b>#90</b> · T-4193</li><li><code>T-2629</code> Finish the prompt alert checks once the suite is green · <b>NO ISSUE</b> · T-4187</li><li><code>T-3401</code> Add a general web request call and an OpenSSL check · <b>NO ISSUE</b> · T-4189</li><li><code>T-3554</code> Tidy the time reserve&#x27;s edge cases and docs · <b>NO ISSUE</b> · T-4188</li><li><code>T-3822</code> Turn on the OpenSSL check in the app build · <b>NO ISSUE</b> · T-4189</li><li><code>T-4552</code> Route a widget tap by its chosen action · <b>#412</b> · T-4476</li><li><code>T-4556</code> Draw buttons as links or intents · <b>NO ISSUE</b> · T-4478</li><li><code>T-4557</code> Build the When tapped setting · <b>#412</b> · T-4476</li><li><code>T-4577</code> Keep a widget run safe when the app is suspended · <b>NO ISSUE</b> · T-4478</li><li><code>T-4622</code> Earthquakes example treats an oversized magnitude as unknown · <b>NO ISSUE</b> · T-4183</li><li><code>T-4647</code> Say the date under Today on Countdown Medium · <b>NO ISSUE</b> · T-4183</li><li><code>T-4834</code> Cite the code that keeps no fix in privacy sources · <b>NO ISSUE</b> · T-4188</li><li><code>T-4835</code> Show an all-day event on its own date after travel · <b>NO ISSUE</b> · T-4183</li><li><code>T-4865</code> Check Developer mode on a phone · <b>#411</b> · T-4190</li><li><code>T-5011</code> Test the settings save&#x27;s failed flush and document it · <b>NO ISSUE</b> · T-4183</li><li><code>T-5658</code> Build the permissions test widget · <b>#413</b> · T-5796</li><li><code>T-5660</code> Build the Python in the widget test widget · <b>NO ISSUE</b> · T-5796</li><li><code>T-5661</code> Build the shipped libraries test widget · <b>#413</b> · T-5796</li><li><code>T-5665</code> Review the test widget list · <b>NO ISSUE</b> · T-5796</li><li><code>T-5708</code> Clear the add-to-home steps before TestFlight · <b>NO ISSUE</b> · T-4183</li><li><code>T-5850</code> Second widget extension for location widgets · <b>NO ISSUE</b> · T-4188</li><li><code>T-5896</code> Fix the failed MacBook job for PyWidgetTests · <b>NO ISSUE</b> · T-4183</li><li><code>T-5911</code> Move existing projects to the format 2 manifest · <b>#412</b> · T-4476</li><li><code>T-6057</code> Run a test widget&#x27;s checks in the app itself · <b>NO ISSUE</b> · T-5796</li><li><code>T-6159</code> Quiet two unused Restart tasks in bridge tests · <b>NO ISSUE</b> · T-4187</li><li><code>T-6236</code> Fix the Swiss review&#x27;s findings · <b>#405</b></li><li><code>T-6502</code> Open the right Habits copy from an older link · <b>NO ISSUE</b> · T-4183</li></ul><h3>Free to start (68)</h3><ul><li><code>T-0245</code> <span title="A measured fact that holds a grade below a letter, however good the rest is.">Cap</span> the size of widget view trees · T-4180</li><li><code>T-0510</code> Save widget scripts where Shortcuts expects them · T-4184</li><li><code>T-0590</code> Test the widget extension&#x27;s default widget choice · T-4180</li><li><code>T-0678</code> Run the refresh button inside the widget extension · T-4181</li><li><code>T-0680</code> Run the device test session for the widget extension</li><li><code>T-0790</code> List saved scripts in the Shortcuts run picker · T-4184</li><li><code>T-0793</code> Add background refresh for widgets in version 1.0 · T-4181</li><li><code>T-0866</code> Tell people when a sibling file leaves widgets stale · T-4184</li><li><code>T-0893</code> Fix three small widget card faults · T-4184</li><li><code>T-0956</code> Replay the widget tests with the shipped Python layout · T-4181</li><li><code>T-1033</code> Rewrite four stale tests after the lock fix · T-4181</li><li><code>T-1181</code> Fix a held finding from the Pernille review · T-4180</li><li><code>T-1284</code> Test that unsafe links in tree views draw no link · T-4180</li><li><code>T-1290</code> Stop test runs rewriting time-based snapshot images · T-4180</li><li><code>T-1766</code> Document the forging risk in the widget runtime header · T-4182</li><li><code>T-1882</code> Count a fetch as good when the data arrived · T-4181</li><li><code>T-2021</code> Measure the widget time budget before setting it · T-4181</li><li><code>T-2232</code> Make the peak memory figure mean one thing · T-4182</li><li><code>T-2912</code> Two small follow-ups from the refresh-ask review · T-4181</li><li><code>T-2938</code> Review the shared wait for the widget burst · T-4181</li><li><code>T-3107</code> Read the phones&#x27; real numbers from the gate build</li><li><code>T-3291</code> Mark failed widgets with the red badge · T-4182</li><li><code>T-4280</code> Run each widget in the widget or app by size · T-4181</li><li><code>T-4433</code> Confirm the Lock Screen refresh tap first · T-4181</li><li><code>T-4435</code> Draw the wrapped refresh glyph on both runtimes · T-4181</li><li><code>T-4494</code> Prove widgets move to the app by size · T-4181</li><li><code>T-4588</code> Hold the New widget id in the widget library too · T-4184</li><li><code>T-4590</code> Check widget sizes and label line breaks more strictly · T-4180</li><li><code>T-4632</code> Decide how many slow runs move a widget · T-4181</li><li><code>T-4638</code> Time the script-widget tap&#x27;s file scan on a large library · T-4185</li><li><code>T-4654</code> Say true things when a Shortcut&#x27;s premade is held back · T-4184</li><li><code>T-4836</code> Stop asking people to edit a file they cannot make · T-4181</li><li><code>T-4840</code> Read the sensor rows from the gate build&#x27;s export</li><li><code>T-4893</code> Count the Shortcut&#x27;s Pro check against its run time · T-4184</li><li><code>T-5008</code> Fold Cyrillic lookalikes before matching a widget token · T-4180</li><li><code>T-5009</code> Make the token test fail on a digit · T-4180</li><li><code>T-5010</code> Give the live-text fixtures letters-only tokens · T-4180</li><li><code>T-5020</code> Test the first render&#x27;s refusal of a run&#x27;s stale time · T-4180</li><li><code>T-5273</code> Show the file changed note when the run&#x27;s text differs · T-4182</li><li><code>T-5275</code> Have Maren review the send-time console sentence · T-4181</li><li><code>T-5276</code> Warm the send scan and pass its whole text · T-4181</li><li><code>T-5310</code> Keep the recipe drawings honestly · T-4184</li><li><code>T-5438</code> Show recent runs and update steps on failing widgets · T-4182</li><li><code>T-5462</code> Measure marketplace Python on a real iPhone</li><li><code>T-5481</code> Open the file a failing widget card names · T-4182</li><li><code>T-5482</code> Redraw a widget when its run starts failing · T-4182</li><li><code>T-5500</code> Check every free premade&#x27;s Home Screen colours · T-4180</li><li><code>T-5546</code> Check the copied versions of licence parts</li><li><code>T-5634</code> Retry a refused widget send at the project boundary · T-4184</li><li><code>T-5656</code> Review the let-go widget pass fix · T-4180</li><li><code>T-5684</code> Review the import main warning in the console · T-4184</li><li><code>T-5817</code> Start every Builder widget with a refresh button · T-4477</li><li><code>T-5843</code> End the widget process only after widgets draw · T-4181</li><li><code>T-5851</code> Close the three Lows from the forged-expiry review · T-4182</li><li><code>T-5855</code> Pin the <span title="A new, permitted reading that removes a cap. A lift rule is that reading, written down before we look.">lift</span> card&#x27;s button and word its refusal · T-4182</li><li><code>T-5930</code> Fix the failed MacBook job for AcknowledgementsUITests · T-4184</li><li><code>T-5957</code> Decide two open background refresh questions · T-4181</li><li><code>T-6080</code> Test the pinned virtualenv zipapp in the real build sandbox</li><li><code>T-6081</code> Test a project&#x27;s data and its widget in the app · T-4477</li><li><code>T-6112</code> Settle the four Lows of the stuck marker review · T-4181</li><li><code>T-6122</code> Re-shoot the Toggle gallery pair after the dimmer track · T-4180</li><li><code>T-6153</code> Fix two Button fault checks that miss the code · T-4180</li><li><code>T-6229</code> Prove the Motion crash test fails without its fix</li><li><code>T-6240</code> Decide the Tinted Toggle&#x27;s on-off track contrast · T-4180</li><li><code>T-6325</code> Find why the net footprint test fails every app merge</li><li><code>T-6422</code> Settle whether install from a file is in 1.0</li><li><code>T-6442</code> Stop listing a moved widget at another project&#x27;s folder</li><li><code>T-6542</code> Find a moved orphan&#x27;s folder by its id first</li></ul></details>
<p class="latest">Drawn by tools/site/task_graph.py from the board, the areas file and plan, main's record of features in hand, the feature switch and the <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lanes</span>' claims, at each site build and every 15 minutes while a session runs. Marks: NO LINKS (the line has no Links field, T-6475), RECORD (the features record names another feature, T-6482), FEATURE-LEVEL NEEDS (being removed, T-6493). Task IDs, short titles, states, account sessions and issue numbers only. No model draws this page.</p>
<script defer src="{{ '/assets/look.js' | relative_url }}"></script><script defer src="{{ '/assets/taskgraph.js' | relative_url }}"></script></div>
