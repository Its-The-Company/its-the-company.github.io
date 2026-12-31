// Source with comments: tools/site/assets/share.js in the company repository.
(function () {
'use strict';
var W = window, D = document, base = new URL('../', D.currentScript.src), said = D.createElement('p');
said.className = 'sh-said'; said.setAttribute('role', 'status'); D.body.appendChild(said);
function old(text) {
return new Promise(function (ok, no) {
var t = D.createElement('textarea'), done = false;
t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
D.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
try { done = D.execCommand('copy'); } catch (e) { done = false; }
t.remove();
if (done) ok(); else no();
});
}
function copy(text) {
var c = navigator.clipboard;
return c && c.writeText ? c.writeText(text).catch(function () { return old(text); }) : old(text);
}
function say(b, words, ok) {
var t = b.querySelector('span') || b;
if (!b.shWas) b.shWas = [t.textContent, b.getAttribute('aria-label')];
clearTimeout(b.shTime);
t.textContent = words; b.setAttribute('aria-label', words); b.classList.toggle('sh-ok', ok);
said.textContent = ''; said.textContent = words;
b.shTime = setTimeout(function () {
t.textContent = b.shWas[0]; b.setAttribute('aria-label', b.shWas[1]); b.classList.remove('sh-ok'); said.textContent = '';
}, 2000);
}
function send(b, words, path) {
var url = new URL(path, base).href;
function copied() {
return copy(words + '\n' + url).then(function () { say(b, 'Link copied', true); }, function () { say(b, 'Not copied', false); });
}
if (navigator.share && W.matchMedia && W.matchMedia('(pointer:coarse)').matches)
return navigator.share({ text: words, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') return copied(); });
return copied();
}
function quote(who, at, first) {
var when = new Date(at).toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
var s = String(first || '').replace(/\s+/g, ' ').trim();
if (s.length > 70) s = s.slice(0, 70).replace(/\s+\S*$/, '').replace(/[\uD800-\uDBFF]$/, '') + '…';
return who + ', ' + when + (s ? ': “' + s + '”' : '');
}
function dress(b, label, words, path) {
var NS = 'http://www.w3.org/2000/svg', s = D.createElementNS(NS, 'svg'), p = D.createElementNS(NS, 'path'), t = D.createElement('span');
s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('focusable', 'false');
p.setAttribute('d', 'M12 15V3m0 0L8 7m4-4 4 4M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2');
s.appendChild(p); t.textContent = 'Share'; b.textContent = ''; b.appendChild(s); b.appendChild(t);
b.type = 'button'; b.className = 'sh'; b.setAttribute('aria-label', label); b.hidden = false;
b.onclick = function () { send(b, words(), path()); };
}
W.CompanyShare = { send: send, quote: quote };
Array.prototype.forEach.call(D.querySelectorAll('button[data-share]'), function (b) {
dress(b, 'Share this report', function () { return b.getAttribute('data-title'); }, function () { return b.getAttribute('data-share'); });
});
var root = D.getElementById('issue-root');
function issue() {
var head = root.querySelector('.iq-hd'), h = head && head.querySelector('h1');
if (!h || head.querySelector('.sh')) return;
var b = D.createElement('button'), n = (/^#(\d{1,7})$/.exec(W.location.hash) || [])[1];
if (!n) return;
dress(b, 'Share this issue', function () { return h.textContent.trim(); }, function () { return 's/issue.html#' + n; });
head.insertBefore(b, h);
}
if (root) { new MutationObserver(issue).observe(root, { childList: true, subtree: true }); issue(); }
})();
