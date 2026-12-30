// Source with comments: tools/site/assets/readmarks.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite, D = document, W = window, LS = W.localStorage;
var SM = '<!-- site-state marks -->', DM = '<!-- site-state -->', IM = '<!-- site-state issues -->', CAP = { page: 400, issue: 300, chat: 100 };
function num(v) { return typeof v === 'number' && v > 0 && isFinite(v) ? v : 0; }
function obj(o) { return o && typeof o === 'object' ? o : {}; }
function times(o) { var r = {}; Object.keys(obj(o)).sort().forEach((i) => { if (num(o[i])) r[i] = o[i]; }); return r; }
function kindOf(r, kind) { return r[kind] || (r[kind] = { u: 0, s: 0, m: {}, x: {} }); }
function norm(x) {
var out = {};
Object.keys(obj(x)).sort().forEach((kind) => {
var k = x[kind]; if (!k || typeof k !== 'object') return;
var m = times(k.m), back = times(k.x), u = num(k.u), ids = Object.keys(m), over = ids.length - (CAP[kind] || 300);
if (over > 0) ids.sort((a, b) => m[a] - m[b] || (a < b ? -1 : 1)).slice(0, over).forEach((i) => { if (kind !== 'issue') u = Math.max(u, m[i]); delete m[i]; delete back[i]; });
out[kind] = { u: u, s: num(k.s), m: m, x: back };
});
return out;
}
function merge(a, b) {
var out = norm(a), more = norm(b);
Object.keys(more).forEach((kind) => {
var k = kindOf(out, kind), n = more[kind];
k.u = Math.max(k.u, n.u);
k.s = k.s && n.s ? Math.min(k.s, n.s) : k.s || n.s;
['m', 'x'].forEach((f) => { Object.keys(n[f]).forEach((i) => { if (!(k[f][i] >= n[f][i])) k[f][i] = n[f][i]; }); });
});
return norm(out);
}
function same(a, b) { return JSON.stringify(norm(a)) === JSON.stringify(norm(b)); }
function after(body, mark) { var t = String(body || '').trim(); if (t.indexOf(mark) !== 0) return null; try { return JSON.parse(t.slice(mark.length)); } catch (e) { return null; } }
var rec = {}, cache = {}, login = null, watch = [], busy = null, more = false, failed = false, last = 0, timer = 0, sent = '', home = 0;
var signed = !!(S && S.getToken && S.getToken());
function json(r) { if (!r.ok) throw new Error(S.said(r)); return r.json(); }
function tell() { watch.forEach((f) => { try { f(); } catch (e) { setTimeout(() => { throw e; }); } }); }
function read(k) { try { return JSON.parse(LS.getItem(k)); } catch (e) { return null; } }
function write(k, v) { try { LS.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (e) { /* full or blocked: this page still has it */ } }
function key() { return 'company.marks.' + login; }
function reload() {
if (login === null) return;
var c = obj(read(key()));
cache = Object.assign({}, c, cache.ok || cache.c ? cache : {});
rec = merge(rec, c.r);
}
function persist() { if (login === null) return; cache.r = rec = merge(rec, obj(read(key())).r); write(key(), cache); }
function at(kind, id, since) {
var k = rec[kind]; if (!k) return 0;
var m = k.m[id] || 0, x = k.x[id] || 0;
if (m > x) return m;
return !x && since && since <= Math.max(k.u, k.s) ? since : 0;
}
function set(kind, id, v) { var k = kindOf(rec, kind); if (k.m[id] >= v && k.m[id] > (k.x[id] || 0)) return false; k.m[id] = Math.max(v, (k.x[id] || 0) + 1); return true; }
function mark(kind, what, when) {
var map = {}, n = 0;
if (what && typeof what === 'object' && !Array.isArray(what)) map = what; else [].concat(what).forEach((i) => { map[i] = when; });
Object.keys(map).forEach((i) => { if (set(kind, i, num(map[i]) || Date.now())) n++; });
if (n) changed();
}
function unmark(kind, id) { var k = kindOf(rec, kind); if (!at(kind, id)) return; k.x[id] = Math.max(Date.now(), k.m[id]); changed(); }
function changed() { persist(); tell(); soon(); }
function chat() {
var n = 0, k = kindOf(rec, 'chat');
for (var i = 0; i < LS.length; i++) {
var m = /^company\.seen\.(\d+)$/.exec(LS.key(i) || ''), t = m && Date.parse(LS.getItem(m[0]));
if (t && set('chat', m[1], t)) n++;
}
var s0 = Date.parse(LS.getItem('company.seen0')) || 0;
if (s0 && (!k.s || s0 < k.s)) { k.s = s0; n++; }
return n;
}
function iso(t) { return new Date(t).toISOString().replace('.000Z', 'Z'); }
function mirror() {
var k = rec.chat; if (!k) return;
Object.keys(k.m).forEach((n) => { if (!(Date.parse(LS.getItem('company.seen.' + n)) >= k.m[n])) write('company.seen.' + n, iso(k.m[n])); });
if (k.s && !(Date.parse(LS.getItem('company.seen0')) <= k.s)) write('company.seen0', iso(k.s));
}
var BEGAN = Date.parse('2026-12-30T00:00:00Z');
function seen(list) { (Array.isArray(list) ? list : []).forEach((i) => { if (typeof i === 'string' && !at('page', i)) set('page', i, BEGAN); }); }
function issues(st) {
st = obj(st);
[].concat(st.r || [], st.m || [], st.a || []).forEach((n) => { if (n > 0 && !at('issue', n) && !(rec.issue && rec.issue.x[n])) set('issue', n, obj(st.q)[n] === 'L' ? num(st.t) || 1 : Date.now()); });
}
function old() {
var owner = LS.getItem('company.marks.owner');
if (owner && owner !== login) {
for (var i = LS.length - 1; i >= 0; i--) { var k = LS.key(i) || ''; if (/^company\.(seen0?$|seen\.|bell\.|issues\.state)/.test(k)) LS.removeItem(k); }
cache.i = 1;
}
write('company.marks.owner', login);
if (cache.i) return;
cache.i = 1;
seen(read('company.bell.seen')); seen(read('company.docs.seen.' + login)); issues(read('company.issues.state'));
}
function start(l) {
login = l;
var c = obj(read(key())); cache = c; rec = merge(c.r, rec);
old(); chat(); persist(); mirror();
}
function who() {
if (login !== null) return Promise.resolve(login);
return S.gh('/user').then(json).then((u) => {
var l = String(u.login || '').toLowerCase(); if (!l) throw new Error('no login');
write('company.docs.login', { k: tok(), l: l }); start(l); return l;
});
}
function tok() { var t = S.getToken(), h = 5381, k; for (k = 0; k < t.length; k++) h = ((h * 33) ^ t.charCodeAt(k)) >>> 0; return h.toString(36); }
function repo() { var e = D.querySelector('script[data-repo]'); return e ? e.getAttribute('data-repo') : ''; }
function issue() {
home = home || +LS.getItem('company.docs.issue') || 0;
if (!repo()) return Promise.reject(new Error('no repository'));
if (home) return Promise.resolve(home);
return S.gh('/repos/' + repo() + '/issues?labels=site-state&state=all&per_page=1').then(json).then((l) => {
home = (l[0] && l[0].number) || 0; if (home) write('company.docs.issue', String(home)); return home;
});
}
function ours(mk) { return (cache.c || []).filter((c) => after(c.body, mk) !== null).sort((a, b) => (a.created_at < b.created_at ? -1 : 1)); }
function take() {
ours(SM).forEach((c) => { rec = merge(rec, after(c.body, SM)); });
ours(DM).forEach((c) => { seen(after(c.body, DM).seen); });
if (!cache.j) { ours(IM).forEach((c) => { issues(after(c.body, IM)); }); cache.j = 1; }
mirror();
}
function push() {
if (!cache.ok || !home) return Promise.resolve();
var mine = ours(SM)[0], body = SM + '\n' + JSON.stringify(rec);
if (body === sent || (mine ? same(after(mine.body, SM), rec) : !Object.keys(rec).some((k) => rec[k].s || Object.keys(rec[k].m).length))) return Promise.resolve();
sent = body;
var h = S.hdrs(); h['Content-Type'] = 'application/json';
return fetch(S.API + '/repos/' + repo() + (mine ? '/issues/comments/' + mine.id : '/issues/' + home + '/comments'), { method: mine ? 'PATCH' : 'POST', headers: h, body: JSON.stringify({ body: body }), keepalive: true })
.then(S.checkAuth).then(json).then((c) => {
cache.c = (cache.c || []).filter((x) => x.id !== c.id).concat([{ id: c.id, created_at: c.created_at, body: body, user: c.user }]); cache.e = ''; sent = ''; persist();
}, (e) => { sent = ''; throw e; });
}
function sync() {
if (!signed || (S.rejected && S.rejected())) return Promise.resolve(null);
if (busy) return busy;
more = false;
busy = who().then(issue).then((no) => {
if (!no) { cache.ok = 1; persist(); return []; }
return S.gh('/repos/' + repo() + '/issues/' + no + '/comments?per_page=100', { etag: cache.e }).then((r) => {
if (r.status === 304) return null;
var e = r.headers.get('ETag');
return json(r).then((l) => {
cache.e = e || '';
cache.c = l.filter((c) => c.user && String(c.user.login).toLowerCase() === login).map((c) => ({ id: c.id, created_at: c.created_at, body: c.body, user: { login: c.user.login } }));
});
}).then(() => { reload(); chat(); take(); cache.ok = 1; persist(); return push().then(() => cache.c || []); });
}).then((v) => { failed = false; last = cache.t = Date.now(); persist(); return v; }, () => { failed = true; return null; })
.then((v) => { busy = null; tell(); if (more) soon(); return v; });
return busy;
}
function soon() {
if (!signed) { chat(); persist(); return; }
if (login !== null && chat()) persist();
if (busy) { more = true; return; }
clearTimeout(timer); timer = setTimeout(sync, 300);
}
function flush() {
if (!signed || login === null) return;
reload(); chat(); persist(); push().catch(() => { /* the next page sends it */ });
}
function fresh() { if (login !== null) { reload(); tell(); } if (Date.now() - last > 6e4) sync(); }
function known() { return !signed || last > 0 || Date.now() - (cache.t || 0) < 6e4; }
function onChange(f) { watch.push(f); }
W.ReadMarks = {
at: at, mark: mark, unmark: unmark, watch: onChange, sync: sync, soon: soon, merge: merge, norm: norm,
known: known, settled: () => known() || failed,
badge: (kind, items, draw) => { function go() { draw(items.filter((d) => !at(kind, d.i, Date.parse(d.t) || 0))); } onChange(go); go(); }
};
if (!signed) start('');
else {
var c = read('company.docs.login');
if (c && c.k === tok() && c.l) start(c.l);
setTimeout(() => { sync(); }, 0);
W.addEventListener('online', () => { sync(); });
}
W.addEventListener('pagehide', flush);
W.addEventListener('pageshow', (e) => { if (e.persisted) { fresh(); if (signed) sync(); } });
W.addEventListener('storage', (e) => { if (login !== null && e.key === key()) { reload(); tell(); } });
D.addEventListener('visibilitychange', () => { if (D.hidden) flush(); else fresh(); });
})();
