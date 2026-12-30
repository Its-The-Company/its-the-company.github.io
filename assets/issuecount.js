// Source with comments: tools/site/assets/issuecount.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite, D = document, me = D.currentScript, K = 'company.issues.count', AGE = 6e4, NEVER = ['unrelated', 'report'];
var DAY = 864e5, SM = '<!-- site-state issues -->', SL = 'company.issues.state';
function etMs(d, t) {
var g = Date.parse(d + 'T' + (t || '23:59') + ':00Z'), o = 0;
try {
var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
.formatToParts(new Date(g)).forEach((x) => { p[x.type] = x.value; });
o = Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute) - g;
} catch (e) { o = -5 * 36e5; }
return g - o;
}
function dl(body) {
var m = /^[ \t>*_-]*Deadline\b[*_:\s]*(\d{4}-\d\d-\d\d)(?:[ \t]+|T)?(?:(\d{1,2}):(\d\d)(?:[ \t]*([AaPp])\.?[Mm]\b\.?)?)?/im.exec(String(body || '')), h = m && +m[2];
if (m && m[4]) h = h < 1 || h > 12 ? 99 : h % 12 + (/p/i.test(m[4]) ? 12 : 0);
return !m || h > 23 ? 0 : etMs(m[1], m[2] && ('0' + h).slice(-2) + ':' + m[3]) || 0;
}
function due(n, o, st) { var v = st.d[n]; return v === undefined ? (o.dl || 0) : v; }
function queue(n, o, st, now) { var v = due(n, o, st); return !v || v - now <= DAY || o.l.indexOf('emergency') >= 0 ? 'N' : 'L'; }
function badged(n, o, st, now) {
var R = window.ReadMarks;
if (!R) return st.r.indexOf(n) < 0;
var at = R.at('issue', n), v = due(n, o, st);
return !at || (v > 0 && v - now <= DAY && at < v - DAY && o.l.indexOf('emergency') < 0);
}
function tier(n, o, st, now) { var v = st ? due(n, o, st) : (o.dl || 0); return !v || v <= now ? 'r' : 'b'; }
function ints(a) { return Array.isArray(a) ? a.filter((v) => v > 0 && v % 1 === 0).slice(-300) : []; }
function norm(x) {
var b = { d: {}, r: [], q: {}, s: null, t: 0 };
if (!x || typeof x !== 'object') return b;
['d', 'q'].forEach((k) => { if (x[k] && typeof x[k] === 'object') Object.keys(x[k]).forEach((n) => { if (/^\d+$/.test(n) && (k === 'q' ? x.q[n] === 'N' || x.q[n] === 'L' : typeof x.d[n] === 'number')) b[k][n] = x[k][n]; }); });
b.r = ints([].concat(x.r || [], x.m || [], x.a || [])).filter((v, i, a) => a.indexOf(v) === i); if (Array.isArray(x.s)) b.s = ints(x.s); b.t = +x.t || 0;
return b;
}
function drop(a, n) { var k = a.indexOf(n); if (k >= 0) a.splice(k, 1); }
function act(st, n, o, kind, v, now) {
var R = window.ReadMarks;
if (R) R[kind === 'unread' ? 'unmark' : 'mark']('issue', n);
if (kind === 'delay') {
st.d[n] = v; drop(st.r, n); st.q[n] = queue(n, o, st, now); st.r.push(n);
} else if (kind === 'read') { if (st.r.indexOf(n) < 0) st.r.push(n); } else drop(st.r, n);
}
function settle(st, open, now, all) {
var moved = [], fresh = [], seen = st.s === null ? null : st.s;
Object.keys(open).forEach((s) => {
var n = +s, q = queue(n, open[s], st, now);
if (st.q[n] === 'L' && q === 'N') { drop(st.r, n); moved.push(n); }
st.q[n] = q;
if (seen && seen.indexOf(n) < 0) { fresh.push(n); seen.push(n); }
});
if (seen === null) st.s = Object.keys(open).map(Number);
if (all) { ['d', 'q'].forEach((k) => { Object.keys(st[k]).forEach((n) => { if (!open[n]) delete st[k][n]; }); }); st.r = st.r.filter((n) => open[n]); }
return { moved: moved, fresh: fresh };
}
function login(u) { return String((u && u.login) || '').toLowerCase(); }
function answered(i, last, inv) { return last ? /\(automatic receipt\)\s*$/.test(last.body || '') || inv(login(last.user || last.author)) : inv(login(i.user || i.author)); }
function count(b, open, all, st, now) {
var n = b.rest || 0, ans = 0, later = 0, red = 0, shown = {};
function off(o, k) { return b.skip.indexOf(k) >= 0 || ['main', 'site-state'].some((x) => o.l.indexOf(x) >= 0); }
function add(o, k) { if (o && o.ans) ans++; else if (!st || !o || badged(k, o, st, now)) { n++; if (st && o && queue(k, o, st, now) === 'L') later++; if (o && tier(k, o, st, now) === 'r') red++; } }
(b.rows || []).forEach((ns) => {
ns.forEach((k) => { shown[k] = 1; });
var live = ns.filter((k) => !all || (open[k] && !off(open[k], k)));
if (live.length) add(open[live[0]], live[0]);
});
Object.keys(open).forEach((s) => {
var k = +s, o = open[s];
if (!shown[k] && b.named.indexOf(k) < 0 && !off(o, k) && !o.l.some((x) => NEVER.indexOf(x) >= 0)) add(o, k);
});
return { n: n, ans: ans, later: later, red: red };
}
function draw(c) {
var a = D.querySelector('nav a[data-issues]');
if (!a || c.n == null) return;
if (!c.n) { a.querySelectorAll('.nbs, .nb').forEach((e) => e.remove()); return; }
var t = c.n + ' waiting on the Investors' + (c.live ? ', read from GitHub at ' + S.clock(c.t) : ' at the site build, ' + S.clock(c.t, { month: 'short', day: 'numeric' }))
+ (c.red != null ? '; ' + c.red + ' past due or with no deadline, ' + (c.n - c.red) + ' new' : '')
+ (c.later ? '; ' + c.later + ' of them in Later and not delayed, still new: opening ' + (c.later === 1 ? 'it' : 'each') + ' on Issues clears ' + (c.later === 1 ? 'it' : 'them') : '')
+ (c.ans ? '; ' + c.ans + ' answered, waiting on the company' : '');
var w = a.querySelector('.nbs');
a.querySelectorAll('.nb').forEach((e) => e.remove());
if (!w) { a.appendChild(D.createTextNode(' ')); w = a.appendChild(S.el('span', 'nbs')); }
(c.red == null ? [['', c.n]] : [['nb-r', c.red], ['nb-b', c.n - c.red]]).forEach((p) => { if (p[1] > 0) { var e = w.appendChild(S.el('span', 'nb' + (p[0] ? ' ' + p[0] : ''))); e.textContent = String(p[1]); e.title = t; e.setAttribute('aria-label', t); } });
}
function put(n, ans, later, red) { draw({ n: n, ans: ans, later: later || 0, red: red == null ? null : red, t: Date.now(), live: 1 }); }
function build() { var o = D.querySelector('nav a[data-issues]>.nb[hidden]'), x; if (o) { x = o.cloneNode(1); x.hidden = !1; o.replaceWith(x); } }
window.IssueCount = { answered: answered, count: count, put: put };
window.IssueQ = { dl: dl, queue: queue, tier: tier, badged: badged, act: act, settle: settle, norm: norm, due: due, DAY: DAY, et: etMs };
if (!S || !S.getToken || !S.getToken() || !me) { build(); return; }
var Q = 'query($o:String!,$r:String!){repository(owner:$o,name:$r){a:object(expression:"HEAD:investors/allowlist.md"){...on Blob{text}}'
+ 'i:issues(states:OPEN,first:100){pageInfo{hasNextPage}nodes{number title body author{login}labels(first:20){nodes{name}}comments(last:1){nodes{author{login}body}}}}}}';
function json(r) { if (!r.ok) throw new Error(S.said(r)); return r.json(); }
var LS = localStorage, rem = null, hno = 0, busy = 0, dirty = null, rp = '';
function who() {
var t = S.getToken().slice(-6), c = (LS.getItem('company.issues.login') || '').split(':');
if (c[0] === t && c[1]) return Promise.resolve(c[1]);
return S.gh('/user').then(json).then((u) => { var l = login(u); if (l) LS.setItem('company.issues.login', t + ':' + l); return l; });
}
function home(repo) {
var n = +LS.getItem('company.docs.issue');
if (n) return Promise.resolve(n);
return S.gh('/repos/' + repo + '/issues?labels=site-state&state=all&per_page=1').then(json).then((l) => { n = l[0] && l[0].number; if (n) LS.setItem('company.docs.issue', String(n)); return n || 0; });
}
function mine(list, l) { return list.filter((c) => c.user && login(c.user) === l && String(c.body || '').indexOf(SM) === 0).sort((a, b) => (a.created_at < b.created_at ? -1 : 1))[0] || null; }
function lget() { try { return norm(JSON.parse(LS.getItem(SL))); } catch (e) { return norm(); } }
function load(repo) {
var st = lget(), R = window.ReadMarks;
rp = repo;
return who().then((l) => home(repo).then((no) => {
if (!no || !R) return st;
return R.sync().then((list) => {
if (!list) return st;
hno = no; rem = mine(list, l);
var r = norm(rem && (() => { try { return JSON.parse(rem.body.slice(SM.length)); } catch (e) { return null; } })());
if (r.t > st.t) { st = r; try { LS.setItem(SL, JSON.stringify(st)); } catch (e) {} }
return st;
});
})).catch(() => st);
}
function save(st, quiet) {
if (!quiet) st.t = Date.now();
try { LS.setItem(SL, JSON.stringify(st)); } catch (e) {}
if (!hno) return;
if (busy) { dirty = st; return; }
busy = 1;
var h = S.hdrs(); h['Content-Type'] = 'application/json';
var body = JSON.stringify({ body: SM + '\n' + JSON.stringify(st) });
fetch(S.API + '/repos/' + rp + (rem ? '/issues/comments/' + rem.id : '/issues/' + hno + '/comments'), { method: rem ? 'PATCH' : 'POST', headers: h, body: body, keepalive: true }).then(S.checkAuth).then(json)
.then((c) => { rem = c; }, () => {})
.then(() => { busy = 0; if (dirty) { var d = dirty; dirty = null; save(d, true); } });
}
function note(n, due, title) {
if (typeof Notification === 'undefined' || Notification.permission !== 'granted' || LS.getItem('company.notify') !== 'on') return;
try { new Notification(due ? 'Issue #' + n + ' is due within 24 hours' : 'New issue #' + n, { body: title || '', tag: 'company-issue-' + n + (due ? 'd' : '') }); } catch (e) {}
}
function sync(st, open, now, all) {
var before = JSON.stringify(st), z = settle(st, open, now, all);
z.fresh.forEach((n) => note(n, 0, open[n] && open[n].t)); z.moved.forEach((n) => note(n, 1, open[n] && open[n].t));
if (JSON.stringify(st) !== before) save(st, true);
}
function hold(st, n, o) {
var keep = JSON.stringify(st), was = badged(n, o, st, Date.now());
return () => { Object.assign(st, JSON.parse(keep)); if (was && window.ReadMarks) window.ReadMarks.unmark('issue', n); };
}
function mark(n, o) { var R = window.ReadMarks; if (R && badged(n, o, lget(), Date.now())) R.mark('issue', n); }
function seen(st, n, o) {
if (st.r.indexOf(n) >= 0 && !badged(n, o, st, Date.now())) return;
act(st, n, o, 'read', 0, Date.now()); save(st, true);
window.IssueCount.read(1);
}
Object.assign(window.IssueQ, { load: load, save: save, sync: sync, local: lget, hold: hold, mark: mark, seen: seen });
var gen = 0, cur = null;
function listing() { var root = D.getElementById('needs-root'); return root && !root.getAttribute('data-mode'); }
function show() {
var R = window.ReadMarks;
if (!cur || listing() || (R && !R.known())) return;
var x = count(cur.b, cur.open, cur.all, lget(), Date.now());
draw({ n: x.n, ans: x.ans, later: x.later, red: x.red, t: cur.t, live: 1 });
}
function read(force) {
var c = null, my;
try { c = JSON.parse(sessionStorage.getItem(K)); } catch (e) {}
if (c && c.b && Date.now() - c.t < AGE) { cur = c; show(); if (!force) return; }
if (listing()) return;
my = ++gen;
fetch(me.getAttribute('data-count'), { cache: 'no-store' }).then(json).then((b) => {
var rp = String(b.repo || '').split('/'), h = S.hdrs(); h['Content-Type'] = 'application/json';
return fetch(S.API + '/graphql', { method: 'POST', headers: h, body: JSON.stringify({ query: Q, variables: { o: rp[0], r: rp[1] } }) }).then(S.checkAuth).then(json).then((g) => {
var r = g && g.data && g.data.repository, open = {}, names;
if (!r || !r.i) throw new Error('no data');
names = S.parseAllow(r.a && r.a.text);
r.i.nodes.forEach((i) => {
open[i.number] = { l: i.labels.nodes.map((x) => String(x.name).toLowerCase()), ans: answered(i, i.comments.nodes[0] || null, (l) => names.indexOf(l) >= 0), dl: dl(i.body), t: String(i.title || '').slice(0, 120) };
});
var all = !r.i.pageInfo.hasNextPage, now = Date.now(), qs = {};
Object.keys(open).forEach((k) => { var o = open[k]; if (b.skip.indexOf(+k) < 0 && !o.l.some((x) => NEVER.indexOf(x) >= 0) && o.l.indexOf('main') < 0 && o.l.indexOf('site-state') < 0) qs[k] = o; });
return load(b.repo).then((st) => {
if (my !== gen) return;
sync(st, qs, now, all);
Object.keys(open).forEach((k) => { delete open[k].t; });
cur = { b: { rest: b.rest, rows: b.rows, named: b.named, skip: b.skip }, open: open, all: all, t: now };
try { sessionStorage.setItem(K, JSON.stringify(cur)); } catch (e) {}
show();
});
});
}).catch(() => {});
}
window.IssueCount.read = read;
if (window.ReadMarks) window.ReadMarks.watch(show);
read();
D.addEventListener('visibilitychange', () => { if (!D.hidden) read(); });
})();
