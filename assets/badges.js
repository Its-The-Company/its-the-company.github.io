// Source with comments: tools/site/assets/badges.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite, D = document, W = window;
function under(docs, path, tab) {
return docs.filter((d) => {
var arch = d.f === 'archive' || d.f.indexOf('archive/') === 0;
if (tab && path === '') return !arch;
return path === '' || d.f === path || d.f.indexOf(path + '/') === 0;
}).length;
}
W.DocBadges = { under: under };
var R = W.ReadMarks;
if (!R || !S || !S.getToken || !S.getToken()) return;
var me = D.currentScript, base = me && me.src ? me.src.replace(/assets\/badges\.js.*$/, '') : '', basePath = '';
try { basePath = new URL(base).pathname; } catch (e) { return; }
function local(p) { var q = new URL(p, W.location.href).pathname; return q.indexOf(basePath) === 0 ? '/' + q.slice(basePath.length) : q; }
function when(d) { return Date.parse(d.t) || 0; }
function unread(list) { return list.filter((d) => !R.at('page', d.i, when(d))); }
function each(sel, f) { [].slice.call(D.querySelectorAll(sel)).forEach(f); }
function put(host, n, text) {
var old = host.querySelector(':scope > .nb'); if (old) old.remove();
if (n > 0) {
var b = S.el('span', 'nb', text || String(n)); b.setAttribute('role', 'img'); b.setAttribute('aria-label', (n > 1 ? n + ' new' : 'New'));
host.appendChild(b);
}
}
var man = null, button = null;
function draw() {
if (!man || !R.settled()) return;
var fresh = unread(man.docs), news = unread(man.reports), byUrl = {}, dot = {};
fresh.forEach((d) => { byUrl[d.u] = d; });
news.forEach((d) => { dot[d.u] = d; });
each('main a.card[href]', (a) => {
var u = local(a.getAttribute('href')), old = a.querySelector(':scope > .unread');
put(a, byUrl[u] ? 1 : 0, 'New');
if (dot[u] && !old) { var x = a.appendChild(S.el('span', 'iq-dot unread')); x.title = 'New'; x.setAttribute('role', 'img'); x.setAttribute('aria-label', 'New'); }
if (!dot[u] && old) old.remove();
});
each('a.btn.fld[href]', (a) => { var m = /^\/documents\/(.*?)\/?$/.exec(local(a.getAttribute('href'))); if (m) put(a, under(fresh, m[1])); });
each('.doc-tabs a[href]', (a) => { var m = /^\/documents\/(.*?)\/?$/.exec(local(a.getAttribute('href'))); if (m) put(a, under(fresh, m[1], true)); });
each('nav.subtabs[aria-label="Reports"] a[href]', (a) => { if (local(a.getAttribute('href')) === '/documents/') put(a, under(fresh, '')); });
var main = D.querySelector('main');
if (main && local(W.location.pathname) === '/reports/') {
if (!button) {
button = S.el('button', 'cv-tool mark-all', 'Mark all as read'); button.type = 'button';
button.onclick = () => { R.mark('page', times(man.docs.concat(man.reports))); };
main.insertBefore(button, main.firstChild);
}
button.hidden = !(fresh.length + news.length);
}
}
function times(list) { var map = {}; list.forEach((d) => { map[d.i] = when(d); }); return map; }
function items(l) { return (Array.isArray(l) ? l : []).filter((d) => d && typeof d.i === 'string' && typeof d.u === 'string'); }
W.fetch(base + 'doc-new.json').then((r) => { if (!r.ok) throw new Error(S.said(r)); return r.json(); }).then((m) => {
man = { docs: items(m.docs).filter((d) => typeof d.f === 'string'), reports: items(m.reports) };
var here = local(W.location.pathname).replace(/index\.html$/, '');
R.mark('page', times(man.docs.concat(man.reports).filter((d) => d.u === here)));
R.watch(draw);
draw();
}).catch(() => { /* no manifest: no badges */ });
})();
