// Source with comments: tools/site/assets/chat.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite; if (!S) return;
var API = S.API, NAME = S.NAME, ALLOW = S.ALLOW, NO_TOKEN = S.NO_TOKEN, el = S.el, byId = S.byId, on = S.on, later = S.later;
var getToken = S.getToken, tokenStore = S.tokenStore, hdrs = S.hdrs, gh = S.gh, said = S.said, ago = S.ago, checkAuth = S.checkAuth;
var onDrawn = S.onDrawn, onReject = S.onReject, LS = localStorage, W = window, DE = document.documentElement;
function put(p, c) { return p.appendChild(c); }
function txt(t) { return document.createTextNode(t); }
function mk(p, tag, cls, text) { return p.appendChild(el(tag, cls, text)); }
function attr(e, k, v) { e.setAttribute(k, v); return e; }
var KINDS = { urgent: 'Urgent', report: 'Report', pitch: 'Pitch', chat: 'Chat', other: 'Other' };
function labelsOf(i) { return (i.labels || []).map((x) => String(x.name || x).toLowerCase()); }
function kindOf(i) {
var ls = labelsOf(i);
if (ls.indexOf('emergency') >= 0 || ls.indexOf('urgent') >= 0) return 'urgent';
if (ls.indexOf('report') >= 0) return 'report';
if (ls.indexOf('pitch') >= 0) return 'pitch';
if (ls.indexOf('chat') >= 0 || ls.some((l) => l.indexOf('topic:') === 0)) return 'chat';
return 'other';
}
var DEADLINE = /^[ \t]*(?:[-*+][ \t]+)?\**[ \t]*(?:deadline\**[ \t]*:|(?:needed|answer|decide) by\**[ \t]*:?)\**[ \t]*(.+)$/im;
function etOffset(y, mo, d) {
function sunday(m, n) { var first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(); return 1 + (7 - first) % 7 + 7 * (n - 1); }
return ((mo > 3 && mo < 11) || (mo === 3 && d >= sunday(3, 2)) || (mo === 11 && d < sunday(11, 1))) ? 4 : 5;
}
function deadlineTime(text) {
var d = /(\d{4})-(\d{2})-(\d{2})/.exec(text);
if (!d) return null;
var y = +d[1], mo = +d[2], day = +d[3], rest = text.slice(d.index + d[0].length);
var h = /(?:^|[^\d])(\d{1,2}):(\d{2})(?:[ \t]*([AaPp])\.?[Mm]\b)?/.exec(rest), hh = h ? +h[1] : 23, mm = h ? +h[2] : 59;
if (h && h[3]) hh = hh < 1 || hh > 12 ? 99 : hh % 12 + (/p/i.test(h[3]) ? 12 : 0);  // 12-hour: 6:00 PM, 12:00 AM
if (mo < 1 || mo > 12 || day < 1 || day > 31 || hh > 23 || mm > 59) return null;
var off = /\b(?:UTC|GMT)\b|\d{2}Z\b/.test(rest) ? 0 : etOffset(y, mo, day);
return Date.UTC(y, mo - 1, day, hh + off, mm);
}
function deadlineOf(i) {
var m = DEADLINE.exec(i.body || '');
if (!m) return null;
var text = m[1].replace(/\*+/g, '').trim().replace(/\.$/, '');
if (text.length > 80) text = text.slice(0, 77) + '...';
return text ? { text: text, t: deadlineTime(text) } : null;
}
function now() { return new Date(Date.now()); }
function clock(iso) { return S.clock(iso); }
function dayKey(d) { return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
function dayLabel(iso) { var d = new Date(iso); return dayKey(d) === dayKey(now()) ? 'Today' : d.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' }); }
function newestPages(count) { var p = Math.ceil((+count || 0) / 100); return p > 1 ? [p - 1, p] : [1]; }
var NOTE = /<!--[\s\S]*?(?:-->|$)/g, AS = /<!-- ?as: ?([^>]{1,40}?) ?-->/;
var PTAG = '<!-- plan-mode v1 -->';
function isPlan(b) { return /^<!-- plan-mode v1 -->[ \t]*$/m.test(String(b || '').replace(/\r/g, '')); }
function strip(b) { return String(b || '').replace(NOTE, '').replace(/\r/g, '').trim(); }
function stop(ev) { if (ev && ev.preventDefault) ev.preventDefault(); }
function isReceipt(b) { return /\(automatic receipt\)\s*$/.test(b || ''); }
function flat(o) { return [].concat.apply([], Object.keys(o).map((k) => o[k])); }
function summary(b) {
var ps = strip(b).split(/\n\s*\n/), k, p;
for (k = 0; k < ps.length; k++) {
p = ps[k].replace(/[*_\x60#>]/g, '').replace(/\s+/g, ' ').trim();
if (p && !/^(@[\w-]+[\s,]*)+$/.test(p)) return p.slice(0, 200);
}
return '';
}
function splitQuote(b) {
var t = strip(b), m = /^On [^\n]{4,200}(?:\n[^\n]{0,200})?wrote:\s*$/m.exec(t);
return m && m.index ? [t.slice(0, m.index), t.slice(m.index)] : [t, ''];
}
var md = S.md || ((t, box) => { mk(box, 'p', null, strip(t)); });
function repoLink(href, repo) {
var m = /^https?:\/\/(?:github\.com\/([^/]+\/[^/]+)\/(blob|tree|raw)|raw\.githubusercontent\.com\/([^/]+\/[^/]+))\/([^/?#]+)\/([^?#]+)/.exec(href || '');
if (!m || !repo || (m[1] || m[3]).toLowerCase() !== repo.toLowerCase() || /(^|\/)(\.|%2e){1,2}(\/|$)/i.test(m[5])) return null;
return { ref: m[4], path: m[5].replace(/\/+$/, ''), dir: m[2] === 'tree' };
}
function long(t) { return t.split('\n').reduce((n, l) => n + Math.max(1, Math.ceil(l.length / 40)), 0) > 6; }
function chat(root) {
if (!getToken()) return;
var repo = root.getAttribute('data-repo'), RI = '/repos/' + repo + '/issues', composerOn = root.getAttribute('data-composer') === 'on';
function D(k) { return root.getAttribute('data-' + k) || ''; }
var etags = {}, cache = {}, names = [], issues = [], extra = {}, comments = [], threads = {}, lastDraw = null;
if (D('queue')) (document.head || root).appendChild(Object.assign(el('script'), { src: D('queue') }));
S.repo = repo; S.repoLink = (u) => repoLink(u, repo);
var col = el('div', 'cv-col');
on(col, 'click', (e) => {
var a = e.target.closest && e.target.closest('a'), f = a && D('peek') && (a.pic || repoLink(a.href, repo));
if (!f || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
stop(e); f.url = a.href; f.repo = repo;
if (S.peek) return S.peek(f);
var q = S.peekQ; S.peekQ = f; if (!q) (document.head || root).appendChild(Object.assign(el('script'), { src: D('peek') }));
});
var cur = null, limit = 30;
if (W.history && 'scrollRestoration' in W.history) W.history.scrollRestoration = 'manual';
if (!LS.getItem('company.seen0')) LS.setItem('company.seen0', now().toISOString());
var isDesk = !!(W.matchMedia && W.matchMedia('(min-width:880px)').matches);
var Q = (s) => document.querySelector ? document.querySelector(s) : null;
var main = byId('main'), stripEl = byId('strip'), links = Q('main > .links'), aside = Q('main > .aside'), tog = Q('.now-toggle');
var homeRow = Q('nav.hometabs');
[byId('composer'), byId('urgent'), aside, tog, homeRow].forEach((x) => { if (x) x.hidden = true; });
if (main) { main.insertBefore(col, stripEl || main.firstChild); main.className = 'cv-desk'; }
else put(root, col);
if (stripEl) put(col, stripEl);
var connect = D('connect') || 'connect.html';
if (DE && DE.style) DE.style.setProperty('--cv-tabs-h', '0px');  // the sticky head has no tab row above it now
var view = mk(col, 'div', 'cv-view');
var status = mk(col, 'p', 'meta chat-status muted cv-upd', '');
function noToken() { status.textContent = NO_TOKEN + ' '; mk(status, 'a', null, 'Change the token').href = connect; }
if (links) put(col, links);
var dock = mk(col, 'div', 'cv-dock');
if (W.ResizeObserver) new W.ResizeObserver(() => { DE.style.setProperty('--cv-dock-fit', 'calc(' + dock.getBoundingClientRect().height + 'px + var(--s2))'); }).observe(dock);
var jump = mk(col, 'button', 'cv-jump', 'Latest'); jump.type = 'button'; jump.hidden = true; jump.setAttribute('aria-label', 'Go to the latest message');
function seenAll() { jump.textContent = 'Latest'; markSeen(cur); drawTabs(); }
jump.onclick = () => { bottom(); jump.hidden = true; seenAll(); };
function atLast() {
var m = log && log.lastElementChild; if (!m || !m.getBoundingClientRect) return true;
var d = dock.getBoundingClientRect(), v = Math.min(W.innerHeight || 0, d.height ? d.top : 1e9);
return m.getBoundingClientRect().bottom <= v + 2;
}
function latestShow() { var at = atLast(); if (at && jump.textContent !== 'Latest') seenAll(); jump.hidden = at; }
function topLoad() { var r = eb && !busy && eb.getBoundingClientRect(); if (r && r.bottom > 0 && r.top < W.innerHeight) eb.onclick(); }
if (W.addEventListener) { W.addEventListener('scroll', latestShow, { passive: true }); W.addEventListener('scroll', topLoad, { passive: true }); W.addEventListener('resize', latestShow); }
function login(x) { return String((x && x.user && x.user.login) || '').toLowerCase(); }
function numOf(c) { return +String(c.issue_url || '').split('/').pop(); }
function isInv(l) { return names.indexOf(l) >= 0; }
var FIRST = { friesevan: 'Evan', jeremyfries: 'Jeremy' };
function asker(l) { return (FIRST[l] || 'You') + ' asked'; }
function issue(n) { for (var k = 0; k < issues.length; k++) if (issues[k].number === n) return issues[k]; return extra[n] || null; }
function ttl(i) { return labelsOf(i).indexOf('main') >= 0 ? 'Chat' : i.title; }
function mainN() { return issues.concat(flat(extra)).reduce((m, x) => x.state === 'open' && labelsOf(x).indexOf('main') >= 0 && x.number > m ? x.number : m, 0); }
function byAt(a, b) { return a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : 0; }
function msgsOf(n) { return threads[n] || comments.filter((c) => numOf(c) === n).sort(byAt); }
function allComments() { var by = {}; comments.concat(flat(threads)).forEach((c) => { by[c.id] = c; }); return Object.keys(by).map((k) => by[k]); }
function markSeen(n) { var l = msgsOf(n); if (typeof n === 'number' && l.length) { LS.setItem('company.seen.' + n, l[l.length - 1].created_at); if (W.ReadMarks) W.ReadMarks.soon(); } }
function parse() { var m = /^#t=(\w+)/.exec((W.location && W.location.hash) || ''); return m ? m[1] : 'main'; }
function go(k) { if (k === 'main') k = mainN() || k; var h = '#t=' + k; if (W.location && W.location.hash !== h) W.location.hash = h; if (String(k) !== String(cur)) select(k); }
var want = null;
function route() {
var h = (W.location && W.location.hash) || '', m = /^#m=([ci])(\d{1,12})$/.exec(h);
if (!m) { want = null; var k = parse(); if (String(k) !== String(cur)) select(k); return; }
var open = (n) => { if (W.location.hash === h) { want = { n: n, id: m[1] === 'c' ? m[2] : 'i' + n, seek: true }; select(n); } };
var lost = () => { if (cur === null) select('main'); status.textContent = 'That message could not be opened.'; };
var thread = (n) => { if (issue(n)) open(n); else get(RI + '/' + n).then((i) => { extra[n] = i; open(n); }, lost); };
if (m[1] === 'i') thread(+m[2]); else get(RI + '/comments/' + m[2]).then((c) => thread(numOf(c)), lost);
}
function select(k) {
if (k === 'main') k = mainN() || k;
if (k !== 'main') { k = +k; if (!(k > 0)) k = 'main'; }
if (want && want.n !== k) want = null;
saveDraft(); cur = k; limit = 30; jump.hidden = true; C.open = isDesk || (isMain(k) && composerOn); drawTabs(); drawView(true); drawDock();
if (!want) bottom();
if (isDesk && composerOn && isMain(k) && C.ta.focus) C.ta.focus();
}
function drawTabs() {}
on(W, 'hashchange', route);
function hue(l) { var h = 0, k; for (k = 0; k < l.length; k++) h = (h * 31 + l.charCodeAt(k)) >>> 0; return 'c' + (h % 6); }
function sender(l, body) {
var m = AS.exec(body || ''), inv = isInv(l);
var chip = el('span', 'chip sender ' + (inv ? hue(l) : 'company'), inv ? (m ? m[1] : l) : 'Company');
chip.title = l; return chip;
}
function msgEl(x, clamp) {
var inv = isInv(x.l), pm = isPlan(x.body), m = el('div', 'cv-msg' + (inv ? ' cv-inv' : '') + (pm ? ' cv-plan' : '')), from = mk(m, 'div', 'cv-from');
put(from, sender(x.l, x.body)); if (pm) mk(from, 'span', 'cv-pm', 'Plan mode'); mk(from, 'span', null, clock(x.at));
var b = mk(m, 'div', 'cv-body'), rq = R.parse(x.body);
if (rq) R.draw(b, rq);
var parts = splitQuote(rq ? rq.text : x.body), inner = mk(b, 'div');
md(parts[0], inner);
clamp = clamp && long(parts[0]);
if (parts[1] || clamp) {
if (clamp) inner.className = 'cv-clamp';
var more = mk(b, 'button', 'cv-quoted', 'Show the whole message');
more.type = 'button';
more.onclick = () => { inner.className = ''; if (parts[1]) md(parts[1], inner); more.hidden = true; };
}
copyBtn(m, x.body); R.react(m, x, RC);
if (!inv && String(x.body || '').indexOf('<!-- plan-questions v1 -->') >= 0) {
if (S.plan) S.plan(m, b, x);
else { (S.planQ = S.planQ || []).push([m, b, x]); if (!S.planL && D('plan')) { S.planL = 1; (document.head || root).appendChild(Object.assign(el('script'), { src: D('plan') })); } }
}
return m;
}
var R = S.reply, RB = R.bar(() => { C.open = true; drawDock(); ta.focus(); });
var RC = { post: (id, c) => post('/repos/' + repo + '/issues/comments/' + id + '/reactions', { content: c }),
find: (id) => allComments().filter((k) => k.id === id)[0], reply: (x) => { RB.set(x, RC.name(x), target()); },
name: (x) => sender(x.l, x.body).textContent };
function copyText(t) {
var nav = W.navigator, fb = () => {
var a = document.createElement('textarea'); a.value = t; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
document.body.appendChild(a); a.select(); a.setSelectionRange(0, t.length);
var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
document.body.removeChild(a); return ok;
};
if (nav && nav.clipboard && nav.clipboard.writeText) return nav.clipboard.writeText(t).then(() => true, () => fb());
return Promise.resolve(fb());
}
function copyBtn(m, body) {
var t = String(body || '').replace(NOTE, '').trim(), b = mk(m, 'button', 'cv-copy', 'Copy'), tm = 0;
b.type = 'button'; b.setAttribute('aria-label', 'Copy message');
b.onclick = () => { copyText(t).then((ok) => {
b.textContent = ok ? 'Copied' : 'Copy failed'; b.setAttribute('aria-label', b.textContent); b.classList.add('on');
clearTimeout(tm); tm = setTimeout(() => { b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy message'); b.classList.remove('on'); }, 1500);
}); };
return b;
}
function sysEl(x) { var s = el('div', 'cv-sys'); mk(s, 'span', 'cv-ok', ''); put(s, txt('Received ' + clock(x.at))); copyBtn(s, 'Received ' + clock(x.at)); return s; }
var log = null, head = null, pin = null, anchor = null, shown = {}, lastDay = '', lastAt = '', waitEl = null, pinObs = null;
var low = {}, oerr = {}, busy = 0, eb = null;
function items(n) {
var i = issue(n), out = i && !(low[n] > 1) ? [{ id: 'i' + n, l: login(i), body: i.body, at: i.created_at }] : [];
return out.concat(msgsOf(n).map((c) => { return { id: c.id, l: login(c), body: c.body, at: c.created_at, rx: c.reactions }; }));
}
function add(x, clamp) {
shown[x.id] = 1; lastAt = x.at;
var d = dayKey(new Date(x.at)); if (d !== lastDay) { lastDay = d; mk(log, 'span', 'cv-day', dayLabel(x.at)); }
return put(log, !isInv(x.l) && isReceipt(x.body) ? sysEl(x) : msgEl(x, clamp));
}
function drawThread(open) {
var n = cur, i = issue(n), k = i ? kindOf(i) : 'chat', m0 = isMain(n), d = i && k === 'urgent' && !m0 ? deadlineOf(i) : null;
head = mk(view, 'div', 'cv-head' + (m0 ? ' cv-bare' : ''));
if (!m0) {
mk(head, 'span', 'chip ' + k, KINDS[k]); mk(head, 'span', 'meta', '#' + n);
mk(head, 'h2', null, i ? ttl(i) + (i.state === 'closed' ? ' (closed)' : '') : 'Loading...');
mk(head, 'a', 'meta', '← Chat').href = '#t=main';
}
if (d) put(head, d.t ? due(d) : el('span', 'cv-due', d.text));
pin = mk(head, 'button', 'cv-pin'); pin.type = 'button'; pin.hidden = true;
log = mk(view, 'div', 'cv-log'); shown = {}; lastDay = ''; waitEl = null; anchor = null;
var all = items(n), start = Math.max(0, all.length - limit), q = -1, j;
var at = want ? all.findIndex((x) => String(x.id) === want.id) : -1, lm = null;
if (at >= 0) start = Math.min(start, Math.max(0, at - 10));
for (j = all.length - 1; j >= 0; j--) if (isInv(all[j].l)) { q = j; break; }
var answered = q >= 0 && all.slice(q + 1).some((x) => !isInv(x.l) && !isReceipt(x.body));
if (q >= 0 && start > q) start = q;
if (oerr[n] && start === 0) { var f = mk(log, 'p', 'muted cv-oerr', 'Earlier messages did not load (' + oerr[n] + '). '), r = mk(f, 'button', 'cv-earlier', 'Retry'); r.type = 'button'; r.onclick = () => { older(n); }; }
else if (start > 0 || low[n] > 1) {
eb = mk(log, 'button', 'cv-earlier', busy === n ? 'Loading earlier messages...' : 'Load earlier messages'); eb.type = 'button';
eb.onclick = () => { if (busy) return; limit = all.length - start + 30; if (start < 30 && low[n] > 1 && !oerr[n]) older(n); else keep(); };
}
all.slice(0, start).forEach((x) => { shown[x.id] = 1; });
all.slice(start).forEach((x, j2) => { var m = add(x, answered && j2 + start === q); if (j2 + start === q) anchor = m; if (j2 + start === at) lm = m; });
if (lm) { lm.classList.add('cv-linked'); lm.insertBefore(el('span', 'cv-tag', 'Linked message'), lm.firstChild); lm.tabIndex = -1; }
waitLine();
if (open && !want) position();
else if (lm && (open || want.seek)) { want.seek = !threads[n]; lm.focus({ preventScroll: true }); toMsg(lm); }
if (!threads[n] || !i) readThread(n);
else if (want && !lm) { if (low[n] > 1) { if (!oerr[n]) older(n); } else status.textContent = 'That message could not be opened.'; }
}
function headH() { return head ? head.offsetHeight || 0 : 0; }
function bottom() { if (W.scrollTo && DE) W.scrollTo(0, DE.scrollHeight); }
function toMsg(a) { var under = head && W.getComputedStyle ? parseFloat(W.getComputedStyle(head).top) || 0 : 0; W.scrollTo(0, a.getBoundingClientRect().top + W.scrollY - under - headH() - 8); }
function nearBottom() { var de = DE; return !de || !W.innerHeight || de.scrollHeight - (W.scrollY + W.innerHeight) < 200; }
function position() {
bottom();
markSeen(cur); drawTabs();
if (pinObs) pinObs.disconnect();
if (!anchor || !W.IntersectionObserver) return;
var a = anchor, x = items(cur).filter((m) => isInv(m.l)).pop();
pin.textContent = ''; mk(pin, 'b', null, asker(x.l) + ', ' + clock(x.at)); mk(pin, 'span', null, summary((R.parse(x.body) || x).text || x.body).slice(0, 80));
pin.onclick = () => { toMsg(a); };
pinObs = new W.IntersectionObserver((es) => {
var e = es[es.length - 1]; pin.hidden = e.isIntersecting || e.boundingClientRect.top > (e.rootBounds ? e.rootBounds.top : 0);
}, { rootMargin: '-' + headH() + 'px 0px 0px 0px' });
pinObs.observe(a);
}
function waitLine() {
if (waitEl && waitEl.parentNode) waitEl.parentNode.removeChild(waitEl); waitEl = null;
if (!log) return;
var last = items(cur).filter((x) => !isReceipt(x.body)).pop();
if (!last || !isInv(last.l)) return;
var s = ((S.status && S.status()) || {}).session || {};
var t = 'The company is reading this.' + (s.active && s.started ? ' Session running since ' + clock(s.started) : ' No session is running; one starts each tick');
waitEl = mk(log, 'div', 'cv-wait'); mk(waitEl, 'span', 'cv-dot'); put(waitEl, txt(t + '.'));
}
function update() {
if (typeof cur !== 'number' || !log) return;
var nw = items(cur).filter((x) => !shown[x.id]), de = DE;
if (!nw.length) return waitLine();
if (nw.some((x) => x.at < lastAt)) return keep();
var at = nearBottom() && !box();
nw.forEach((x) => { add(x); }); waitLine();
if (at) { bottom(); markSeen(cur); } else { jump.textContent = 'Latest · ' + nw.length + ' new'; jump.hidden = false; }
}
function keep() {
var below = DE.scrollHeight - W.scrollY, sought = want && want.seek; drawView(false);
if (!sought || want.seek) W.scrollTo(0, DE.scrollHeight - below);   // else the draw found the linked message and went to it
}
function merge(n, l) { var by = {}; (threads[n] || []).concat(l).forEach((c) => { by[c.id] = c; }); threads[n] = Object.keys(by).map((k) => by[k]).sort(byAt); }
function older(n) {
var p = low[n] - 1;
if (busy || !(p >= 1)) return;
busy = n; oerr[n] = ''; if (cur === n) keep();
get(RI + '/' + n + '/comments?per_page=100&page=' + p).then((l) => { merge(n, l || []); low[n] = p; }, (e) => { oerr[n] = e.message || 'no answer'; })
.then(() => { busy = 0; if (cur === n) keep(); });
}
function readThread(n) {
if (!issue(n)) get(RI + '/' + n).then((i) => { extra[n] = i; if (cur === n) { drawTabs(); drawView(true); } }, () => {});
var have = threads[n], i = issue(n), base = RI + '/' + n + '/comments?per_page=100';
var ps = have && have.length ? 0 : newestPages(i && i.comments), paths = ps ? ps.map((p) => p > 1 ? base + '&page=' + p : base) : [base + '&since=' + have[have.length - 1].created_at];
return Promise.all(paths.map((p) => get(p))).then((lists) => {
var first = !have;
merge(n, comments.filter((c) => numOf(c) === n).concat([].concat.apply([], lists.map((l) => l || []))));
if (ps) low[n] = ps[0];
if (cur !== n) return;
if (first) drawView(true); else update();
drawTabs();
}, () => {});
}
function due(d) {
if (!d || !d.t) return null;
var e = el('span', 'cv-due' + (d.t - Date.now() < 864e5 ? ' cv-soon' : ''), S.clock(d.t, { weekday: 'short' }));
attr(e, 'data-t', new Date(d.t).toISOString()); e.title = 'Deadline: ' + d.text; return e;
}
function box() { var f = document.activeElement, s = f && f.tagName === 'TEXTAREA' && f.closest('.cv-view [aria-labelledby]'); return s && s.getAttribute('aria-labelledby'); }
function drawView(open) {
var k = box(), f = document.activeElement, a = f && f.selectionStart, z = f && f.selectionEnd;
view.textContent = ''; log = head = anchor = eb = null;
if (!lastDraw) { var p = mk(view, 'p', 'muted', S.rejected() ? NO_TOKEN + ' ' : 'Loading...'); if (S.rejected()) mk(p, 'a', null, 'Change the token').href = connect; return; }
if (cur === 'main') return;  // no Chat issue yet: nothing above the box until the first message (T-3080)
drawThread(open);
if (k && (f = view.querySelector('[aria-labelledby="' + k + '"] textarea'))) { f.focus({ preventScroll: true }); f.setSelectionRange(a, z); }
}
var pmb = el('button', 'cv-tool cv-pmb', 'Plan mode');
var hint = el('p', 'cv-hint', 'Plan mode: the company reads the code, the board and past decisions first, then replies with questions to tap. Slower than chat, and it uses more of the week.');
pmb.type = 'button';
function isMain(k) { return k === 'main' || (k > 0 && k === mainN()); }
function target() { return typeof cur === 'number' ? cur : mainN() || 'main'; }
function draftKey() { return 'company.draft.' + target(); }
function pOn() { return LS.getItem(draftKey() + '.plan') === '1'; }
function toText() { var n = target(), i = issue(n); return isMain(n) ? 'Chat' : '#' + n + (i ? ' ' + i.title : ''); }
var F = S.attach && S.attach(dock, { say: (k, t, ms) => C.state(k, t, ms), dis: () => C.dis(), ok: () => composerOn && !S.rejected(),
open: () => { if (!C.open) { C.open = true; drawDock(); } } });
var C = S.compose(dock, { key: draftKey, keep: () => cur !== null, open: isDesk, ph: 'Handled as if typed into Claude Code.',
tools: [pmb].concat(F ? F.tools : []), after: [hint].concat(F ? F.after : []), cls: () => (pOn() ? ' cv-plan' : '') + (RB.on(target()) ? ' cv-rep' : '') + (isMain(target()) ? '' : ' cv-thr'), on: () => composerOn, send: () => { doSend(); },
drawn: (o) => { if (main) main.className = 'cv-desk' + (o ? ' cv-open' : ''); },
bar: () => isMain(target()) ? 'Message the company...' : 'Reply to ' + toText() + '...',
to: (to) => {
var p = pOn(), nm = LS.getItem(NAME);
to.textContent = 'To '; mk(to, 'b', null, toText());
if (p) { put(to, txt(' ')); mk(to, 'span', 'cv-pm', 'Plan mode'); }
if (nm) mk(to, 'span', null, '· as ' + nm);
attr(pmb, 'aria-pressed', p ? 'true' : 'false'); hint.hidden = !p;
} });
var draw0 = C.draw; C.draw = () => { draw0(); if (RB.on(target()) && C.open && C.ta.parentNode === dock) dock.insertBefore(RB.el, C.ta); };
var ta = C.ta, drawDock = C.draw, saveDraft = C.save, state = C.state;
on(dock, 'keydown', (ev) => { if (ev.key === 'Escape') RB.esc(target()); });
if (F) C.can = ((f) => () => f() || (F.n() > 0 && !C.busy && !S.rejected()))(C.can);
pmb.onclick = () => { var k = draftKey() + '.plan'; if (pOn()) LS.removeItem(k); else LS.setItem(k, '1'); drawDock(); };
function post(path, body) {
var h = hdrs(); h['Content-Type'] = 'application/json';
return fetch(API + path, { method: 'POST', headers: h, body: JSON.stringify(body) })
.then(checkAuth).then((r) => { if (!r.ok) throw new Error(said(r) + (r.status === 403 || r.status === 404 ? ' (does the token have Issues: read and write?)' : '')); return r.json(); });
}
function cleanName(n) { return (n || '').replace(/[^A-Za-z0-9 _.-]/g, '').trim().slice(0, 40); }
function stamp(text, name, p) { return text.replace(NOTE, '').trim() + (p ? '\n\n' + PTAG : '') + (name ? '\n\n<!-- as: ' + name + ' -->' : ''); }
function doSend() {
if (!composerOn || C.busy || S.rejected()) return;
var text = ta.value.trim(), name = cleanName(LS.getItem(NAME)), p = pOn(), n = target(), dk = draftKey();
if (!text && !(F && F.n())) { state('failed', 'Write a message first.', 4000); return; }
C.set(true); state('', 'Sending...');
var w0 = Promise.resolve();
var who = n === 'main' ? get(RI + '?labels=main').then((l) => { if (l && l[0]) extra[n = l[0].number] = l[0]; return w0; }) : w0;
who.then(() => {
if (typeof n !== 'number') { if (F && F.n()) throw new Error('Chat opens with a first message; send it without files'); return post(RI, { title: 'Chat', body: stamp(text, name, p), labels: ['chat', 'main'] }); }
return (F ? F.up(repo, n) : w0).then((fl) => post(RI + '/' + n + '/comments', { body: RB.wrap(n, stamp(text + (fl || ''), name, p)) }));
}).then((r) => {
LS.removeItem(dk); LS.removeItem(dk + '.plan'); ta.value = ''; RB.clear(); if (F) F.done();
var made = typeof n !== 'number' && r.number;
state('sent', 'Sent' + (made ? ' as #' + r.number : '') + '. A receipt follows within a tick.', 8000);
etags = {}; C.busy = false;
if (made) { extra[r.number] = r; threads[r.number] = []; go(r.number); }
else { if (r.id && threads[n]) threads[n].push(r); else if (r.id) comments.unshift(r); if (cur !== n) go(n); else { update(); drawDock(); } }
load();
}).catch((e) => {
state('failed', 'Not sent: ' + e.message + '. Your text is kept; tap Send to retry.', 30000);
}).then(() => { C.set(false); });
}
S.planCtx = { md: md, items: () => items(cur), isInv: isInv, clock: clock, name: () => cleanName(LS.getItem(NAME)),
send: (t) => post(RI + '/' + cur + '/comments', { body: t }).then((r) => { if (threads[cur]) threads[cur].push(r); else comments.unshift(r); update(); return r; }) };
function get(path) {
return gh(path, { etag: etags[path] }).then((r) => {
if (r.status === 304) return cache[path];
if (!r.ok) throw new Error(said(r));
etags[path] = r.headers.get('ETag'); return r.json().then((j) => { cache[path] = j; return j; });
});
}
function readAllow() {
try { var a = JSON.parse(tokenStore().getItem(ALLOW) || 'null'); return a && Array.isArray(a.names) ? a : null; } catch (e) { return null; }
}
function allow() {
var c = readAllow();
return gh('/repos/' + repo + '/contents/investors/allowlist.md', { etag: c && c.etag }).then((r) => {
if (r.status === 304 && c) return (names = c.names);
if (!r.ok) throw new Error(said(r));
var tag = r.headers.get('ETag');
return r.json().then((f) => {
names = S.parseAllow(atob(f.content.replace(/\n/g, '')));
if (getToken()) tokenStore().setItem(ALLOW, JSON.stringify({ names: names, etag: tag }));
return names;
});
});
}
function refresh() { drawTabs(); update(); }
function load() {
if (document.hidden && lastDraw) return;
var n = lastDraw ? 100 : 30, cached = !lastDraw && readAllow();
Promise.all([cached ? (names = cached.names) : allow(), get(RI + '?state=all&per_page=' + n + '&sort=updated'), get(RI + '/comments?per_page=' + n + '&sort=created&direction=desc')])
.then((res) => {
var same = lastDraw && lastDraw[1] === res[1] && lastDraw[2] === res[2] && String(lastDraw[0]) === String(res[0]);
names = res[0]; issues = res[1].filter((i) => !i.pull_request && labelsOf(i).indexOf('site-state') < 0);
comments = (res[2] || []).filter((c) => String(c.body || '').trim().indexOf('<!-- site-state') !== 0);
if (!lastDraw) { lastDraw = res; route(); } else if (!same) { lastDraw = res; refresh(); }
onDrawn.splice(0).forEach((f) => { f(); });
S.feed(issues, allComments(), names, deadlineOf, kindOf, (k, t) => { go(k); if (t && !C.ta.value.trim()) { C.ta.value = t; saveDraft(); } C.open = true; drawDock(); });
if (cached) allow().then((a) => { if (String(a) !== String(cached.names)) refresh(); }, () => {});
if (typeof cur === 'number' && threads[cur] && n === 100) readThread(cur);
status.textContent = 'Updated ' + clock(now().toISOString()) + '.';
})
.catch((e) => { if (S.rejected()) noToken(); else status.textContent = 'Could not load the threads: ' + e.message + '.'; });
}
var sig = '';
if (S.onStatus) S.onStatus.push((st) => {
var s = JSON.stringify([st.meter, st.personal, st.api_credits, st.session]);
if (s === sig || !lastDraw) return; sig = s;
waitLine();
});
drawView(false); drawDock();
var loadTimer = setInterval(load, 30000);
on(document, 'visibilitychange', () => { if (!document.hidden && !S.rejected()) load(); });
on(W, 'pageshow', (e) => { if (e.persisted && !S.rejected()) load(); });
onReject.push(() => {
clearInterval(loadTimer); C.dis();
noToken(); var u = byId('urgent'); if (u) u.hidden = false; if (!lastDraw) drawView(false);
});
load();
}
var c = byId('chat-root'); if (c) chat(c);
})();
