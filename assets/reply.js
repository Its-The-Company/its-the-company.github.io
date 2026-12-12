// Source with comments: tools/site/assets/reply.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite; if (!S) return;
var el = S.el, on = S.on, later = S.later, stop = S.stop, W = window, D = document, rxDone = {}, openM = null, live = null;
function mk(p, tag, cls, text) { return p.appendChild(el(tag, cls, text)); }
function btn(p, cls, text, label) { var b = mk(p, 'button', cls, text); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; }
var COMMENT = /<!--[\s\S]*?(?:-->|$)/g;
function mid(id) { return typeof id === 'number' ? 'c' + id : String(id); }
function parse(b) {
var L = String(b || '').replace(/\r/g, '').split('\n'), m = /^<!-- reply-to: ([ci]\d{1,12}) -->$/.exec(L[0].trim()), k = 1, q = [], h;
if (!m) return null;
while (k < 3 && /^>/.test(L[k] || '')) q.push(L[k++].replace(/^> ?/, ''));
h = /^\*\*(.*?)\*\*,? ?(.*)$/.exec(q[0] || '');
return { id: m[1], who: h ? h[1] : '', at: h ? h[2] : '', ex: q[1] || '', text: L.slice(k).join('\n').replace(/^\s+/, '') };
}
function excerpt(b) {
var ls = ((parse(b) || { text: String(b || '') }).text).replace(COMMENT, '').split('\n'), k, s = '';
for (k = 0; k < ls.length; k++) {
s = ls[k].replace(/[*_\x60#>]/g, '').replace(/\s+/g, ' ').trim();
if (s && !/^(@[\w-]+[\s,]*)+$/.test(s)) break;
s = '';
}
return s.length > 140 ? s.slice(0, 137) + '...' : s;
}
function make(r, body) {
return '<!-- reply-to: ' + r.id + ' -->\n> **' + r.who + '**, ' + r.at + (r.ex ? '\n> ' + r.ex : '') + '\n\n' + body;
}
function draw(b, r) {
var q = btn(b, 'cv-q', null, 'Go to the message this answers');
mk(q, 'b', null, r.who ? r.who + (r.at ? ', ' + r.at : '') : 'An earlier message');
if (r.ex) mk(q, 'span', null, r.ex);
q.onclick = () => {
var t = D.querySelector('.cv-log [data-mid="' + r.id + '"]'), calm = W.matchMedia && W.matchMedia('(prefers-reduced-motion:reduce)').matches;
if (!t) return;
t.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
t.classList.add('cv-hit'); later(() => { t.classList.remove('cv-hit'); }, 1800);
};
}
function bar(go) {
var rec = null, box = el('div', 'cv-rpl'), tx = mk(box, 'span', 'cv-rpt'), x = btn(box, 'cv-rpx', '×', 'Cancel the reply'), b;
x.onclick = () => { b.clear(); go(); };
return (b = {
el: box,
on: (n) => !!rec && rec.n === n,
set: (x, who, n) => {
rec = { id: mid(x.id), who: who.replace(/[*_\x60<>\[\]\\]/g, '').trim() || 'Someone', at: S.clock(x.at), ex: excerpt(x.body), n: n };
tx.textContent = ''; mk(tx, 'b', null, 'Reply to ' + rec.who); mk(tx, 'span', null, rec.ex);
box.setAttribute('aria-label', 'Replying to ' + rec.who + ': ' + rec.ex); go();
},
clear: () => { rec = null; },
esc: (n) => { if (b.on(n)) { rec = null; go(); } },
wrap: (n, body) => b.on(n) ? make(rec, body) : body
});
}
var RX = [['❤️', 'heart', 'Heart'], ['👍', '+1', 'Thumbs up'], ['👎', '-1', 'Thumbs down'], ['🔥', 'hooray', 'Fire'], ['❓', 'confused', 'Question']],
RXS = RX.concat([['😂', 'laugh', 'Haha']]);
function rxRow(row, x) {
row.textContent = '';
RXS.forEach((r) => { var n = x.rx && x.rx[r[1]]; if (n > 0) mk(row, 'span', 'cv-rx1', r[0] + (n > 1 ? ' ' + n : '')).title = r[2]; });
row.hidden = !row.firstChild;
}
on(D, 'pointerdown', (ev) => { if (openM && !openM.m.contains(ev.target)) openM.shut(); });
on(W, 'scroll', () => { if (live) live(); });
function react(m, x, c) {
var num = typeof x.id === 'number', row = null, rb = null, menu = null, t0 = 0, fired = 0, held = 0, tm = 0, sx = 0, sy = 0;
m.setAttribute('data-mid', mid(x.id));
var cp = m.querySelector('.cv-copy'), acts = el('div', 'cv-acts'), rp = btn(acts, 'cv-copy cv-rp', 'Reply', 'Reply to this message');
if (cp) { m.insertBefore(acts, cp); acts.appendChild(cp); } else m.appendChild(acts);
rp.onclick = () => { shut(); c.reply(x); };
function shut(k) {
if (!menu) return;
var f = k && menu.contains(D.activeElement); menu.remove(); menu = null; openM = null;
if (f && rb) rb.focus();
}
function show(rep) {
if (menu) return rep ? 0 : shut();
if (openM) openM.shut();
var first = null;
menu = mk(m, 'div', 'cv-menu'); openM = { m: menu, shut: shut };
if (num) {
var pick = mk(menu, 'div', 'cv-rxp'); pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', 'React to this message');
RX.forEach((r) => {
var q = btn(pick, null, r[0], r[2]);
q.onclick = () => {
shut();
c.post(x.id, r[1]).then(() => {
if (rxDone[x.id + r[1]]) return; rxDone[x.id + r[1]] = 1;
var k = c.find(x.id); if (k) x.rx = k.reactions = Object.assign({}, k.reactions, { [r[1]]: ((k.reactions || {})[r[1]] || 0) + 1 });
rxRow(row, x);
}, () => {});
};
});
first = pick.firstChild;
}
if (rep) { var rr = btn(menu, 'cv-rpb', 'Reply'); rr.onclick = () => { shut(); c.reply(x); }; }
if (rep) { menu.tabIndex = -1; menu.focus(); } else first.focus();
}
if (num) {
row = mk(m, 'div', 'cv-rx'); rxRow(row, x);
rb = el('button', 'vh', 'React to this message'); rb.type = 'button';
rb.onfocus = () => { rb.className = 'cv-copy'; }; rb.onblur = () => { rb.className = 'vh'; };
rb.onclick = () => { show(); };
m.insertBefore(rb, row.nextSibling);
}
on(m, 'click', (ev) => {
if (ev.target.closest && ev.target.closest('a,button')) return;
if (Date.now() - held < 400) return;  // the click that ends a long press
var t = Date.now(); if (t - t0 > 400) { t0 = t; return; }
t0 = 0; var g = W.getSelection && W.getSelection(); if (g) g.removeAllRanges(); if (num) show();
});
function cancel() { stop(tm); tm = 0; m.classList.remove('cv-press'); if (live === cancel) live = null; }
on(m, 'touchstart', (ev) => {
cancel(); fired = 0;
if (ev.touches.length !== 1 || (ev.target.closest && ev.target.closest('a,button'))) return;
sx = ev.touches[0].clientX; sy = ev.touches[0].clientY; live = cancel; m.classList.add('cv-press');
tm = later(() => { tm = 0; fired = 1; show(1); }, 450);
});
on(m, 'touchmove', (ev) => {
var t = ev.touches[0];
if (tm && t && Math.max(Math.abs(t.clientX - sx), Math.abs(t.clientY - sy)) > 10) cancel();
});
function end(ev) { cancel(); if (fired) { held = Date.now(); fired = 0; if (ev.cancelable) ev.preventDefault(); } }
on(m, 'touchend', end); on(m, 'touchcancel', end);
on(m, 'selectstart', (ev) => { if (tm || fired) ev.preventDefault(); });
on(m, 'contextmenu', (ev) => {
if (ev.target.closest && ev.target.closest('a,button')) return;
var g = W.getSelection && W.getSelection();
if (g && !g.isCollapsed && m.contains(g.anchorNode)) return;
ev.preventDefault(); show(1);
});
on(m, 'keydown', (ev) => { if (ev.key === 'Escape') shut(1); });
}
S.reply = { parse: parse, draw: draw, bar: bar, react: react };
})();
