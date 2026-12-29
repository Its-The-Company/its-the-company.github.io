// Source with comments: tools/site/assets/md.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite; if (!S) return;
var el = S.el, got = {}, io = null;
function put(p, c) { return p.appendChild(c); }
function txt(t) { return document.createTextNode(t); }
function mk(p, tag, cls, text) { return p.appendChild(el(tag, cls, text)); }
var NOTE = /<!--[\s\S]*?(?:-->|$)/g;
var TOK = /(!?\[[^\[\]\n]{0,300}\]\(https?:\/\/[^\s()<>"']{1,900}\)|<img [^<>\n]{1,900}>|`[^`\n]{1,400}`|\*\*[^*\n]+\*\*|https?:\/\/[^\s<>()"']*[^\s<>()"'.,;:!?]|\B#\d+\b)/;
var IMG = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml' };
function strip(b) { return String(b || '').replace(NOTE, '').replace(/\r/g, '').trim(); }
function link(box, u, words, cls) { var a = mk(box, 'a', cls, words); a.href = u; a.rel = 'noopener'; a.target = '_blank'; return a; }
function inline(box, s, flat, row) {
s.split(TOK).forEach((p, k) => {
var m, c = p.charAt(0), i = c === '<' && /\ssrc="(https?:\/\/[^"\s]+)"/i.exec(p);
if (!(k % 2)) { if (p && !(row && !p.trim())) { row = null; put(box, txt(p)); } return; }
if (!flat && i) { row = pic(box, row, i[1], (/\salt="([^"]*)"/i.exec(p) || [])[1]); return; }
if (!flat && c === '!') { m = p.indexOf(']('); row = pic(box, row, p.slice(m + 2, -1), p.slice(2, m)); return; }
row = null;
if (c === '*') return inline(mk(box, 'b'), p.slice(2, -2), flat);
if (c === '`') return mk(box, 'code', null, p.slice(1, -1));
if (flat || c === '<') return put(box, txt(p));
if (c === '[') { m = p.indexOf(']('); return inline(link(box, p.slice(m + 2, -1), m > 1 ? null : p.slice(3, -1)), p.slice(1, m), 1); }
if (c === '#') { mk(box, 'a', null, p).href = '#t=' + p.slice(1); return; }
link(box, p, /\/research\/inbound\/\d+\/[^/]+$/.test(p) ? p.split('/').pop().replace(/^\d{8}T\d{6}(-\d)?-/, '') : p);
});
return row;
}
function pic(box, row, u, words) {
var f = S.repoLink && S.repoLink(u), own = u.indexOf(location.origin + '/') === 0, name = (f ? f.path : u).split('/').pop();
var type = f && !f.dir && IMG[name.split('.').pop().toLowerCase()], a;
words = words || name;
if (!own && !type) { link(box, u, words); return null; }
a = link(row = row || mk(box, 'span', 'cv-pics'), u, words, 'cv-pic');
a.f = own ? { src: u, path: name } : f; a.f.words = words; a.f.type = type;
see(a);
return row;
}
function cells(l) {
var c = l.trim().replace(/^\|/, '').replace(/\\\|/g, '\x00').split('|');
if (c.length > 1 && !c[c.length - 1].trim()) c.pop();
return c.map((x) => x.replace(/\x00/g, '|').trim());
}
function rule(a, b) {
if (a.indexOf('|') < 0 || b.indexOf('|') < 0 || b.indexOf('-') < 0 || !/^[\s|:-]+$/.test(b)) return null;
var d = cells(b);
return d.length < 41 && d.length === cells(a).length && d.every((c) => /^:?-+:?$/.test(c)) ? d.map((c) => c.slice(-1) !== ':' ? '' : c.charAt(0) === ':' ? 'cv-c' : 'cv-r') : null;
}
function line(p, tag, l, al) {
var r = mk(p, 'tr'), c = cells(l).slice(0, al.length);
c.forEach((s, k) => { var d = mk(r, tag, al[k]); inline(d, s); if (k === c.length - 1 && k < al.length - 1) d.colSpan = al.length - k; });
}
function md(text, box) {
var para = null, list = null, ltag = '', li = null, at = null, gap = 0, pp = null, row = null, L = strip(text).split('\n'), n = 0, ln, m, deep, to;
while (n < L.length) {
ln = L[n++];
if (!ln.trim()) { para = null; gap = 1; continue; }
if ((m = /^\s*([-*+]|(\d{1,3})[.)])\s+(.*)$/.exec(ln))) {
var tag = m[2] ? 'ol' : 'ul';
if (!list || ltag !== tag) { list = mk(box, tag); ltag = tag; if (m[2] && +m[2] !== 1) list.start = +m[2]; }
para = pp = null; gap = 0;
inline(at = li = mk(list, 'li'), m[3]);
continue;
}
deep = li && /^\s{2,}\S/.test(ln); to = deep ? li : box;
if (/^\s*(!\[|<img )/.test(ln) && ln.split(TOK).every((p, k) => k % 2 ? /^(!|<img )/.test(p) : !p.trim())) {
if (pp) { if (!row) put(pp, txt(' ')); } else { pp = mk(to, 'p'); row = null; }
row = inline(pp, ln.trim(), 0, row);
} else if ((m = n < L.length && rule(ln, L[n]))) {
var w = mk(to, 'div', 'tbl'), t = mk(w, 'table');
w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Table');
line(mk(t, 'thead'), 'th', ln, m);
for (t = mk(t, 'tbody'), n++; n < L.length && L[n].indexOf('|') >= 0; n++) line(t, 'td', L[n], m);
pp = null;
} else {
pp = null;
if (deep) { if (gap) at = mk(li, 'p'); inline(at, (gap ? '' : ' ') + ln.trim()); gap = 0; continue; }
list = li = null;
if ((m = /^ {0,3}#{1,6}\s+(\S.*)$/.exec(ln))) { para = null; inline(mk(box, 'h4', 'cv-h'), m[1]); continue; }
if (para) mk(para, 'br'); else para = mk(box, 'p');
inline(para, ln);
continue;
}
para = null; gap = 1; if (!deep) list = li = null;
}
}
function see(a) {
if (!window.IntersectionObserver) return load(a);
io = io || new IntersectionObserver((es) => es.forEach((e) => {
if (e.isIntersecting) load(e.target);
if (e.isIntersecting || !e.target.isConnected) io.unobserve(e.target);
}), { rootMargin: '300px' });
io.observe(a);
}
function load(a) {
var f = a.f, k = f.ref + '/' + f.path, h;
if (f.src) return show(a, f.src);
h = S.hdrs(); h.Accept = 'application/vnd.github.raw';
got[k] = got[k] || fetch(S.API + '/repos/' + S.repo + '/contents/' + f.path + '?ref=' + f.ref, { headers: h, cache: 'no-store' }).then(S.checkAuth).then((r) => {
if (!r.ok) throw r;
return r.blob();
}).then((b) => URL.createObjectURL(new Blob([b], { type: f.type })));
got[k].then((u) => show(a, u), () => { delete got[k]; bad(a); });
}
function bad(a) { a.className = 'cv-pic cv-bad'; }
function show(a, u) {
var i = el('img'); i.alt = a.f.words;
i.onload = () => { a.textContent = ''; put(a, i); a.className = 'cv-pic cv-on'; a.pic = Object.assign(a.f, { src: u }); };
i.onerror = () => bad(a);
i.src = u;
}
S.on(window, 'pagehide', (e) => { if (!e.persisted) Object.keys(got).forEach((k) => got[k].then((u) => URL.revokeObjectURL(u))); });
S.md = md;
})();
