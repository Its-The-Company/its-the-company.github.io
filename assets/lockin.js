// Source with comments: tools/site/assets/lockin.js in the company repository.
(() => {
'use strict';
var S = window.CompanySite;
if (!S) return;
function repo() {
var e = document.querySelector('.lk-home[data-repo]') || document.getElementById('chat-root');
return (e && e.getAttribute('data-repo')) || '';
}
var MW = { full: 'FULL SPEED' };
var Y = 'Sent. This changes when the company reads it, usually within 15 minutes.';
var sent = null, sentT = 0;
function day(x) { return new Date(x).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); }
function today(t) { return !!t && day(t) === day(Date.now()); }
S.modes = () => { var st = (S.status && S.status()) || {}, k = st.lock_in || {}; return k.modes && today(k.at || st.at) ? k.modes : null; };
function check() {
var ms = S.modes() || {}, m = /^(\w+) (.+)$/.exec(sent || '');
if (m && (m[1] === 'all' ? Object.keys(ms).length && Object.keys(ms).every((a) => ms[a] === m[2]) : ms[m[1]] === m[2])) {
sent = null; clearTimeout(sentT);
}
}
function send(to, word, say) {
sent = to; say = say || function () {};
S.gh('/repos/' + repo() + '/issues?labels=main&state=open&per_page=5').then((r) => {
if (!r.ok) throw new Error(S.said(r));
return r.json();
}).then((a) => {
var i = (a || []).filter((x) => !x.pull_request)[0];
if (!i) throw new Error('no open Chat thread found');
var h = S.hdrs(); h['Content-Type'] = 'application/json';
return fetch(S.API + '/repos/' + repo() + '/issues/' + i.number + '/comments', { method: 'POST', headers: h, body: JSON.stringify({ body: word }) }).then(S.checkAuth);
}).then((r) => {
if (!r.ok) throw new Error(S.said(r) + (r.status === 403 || r.status === 404 ? ' (does the token have Issues: read and write?)' : ''));
sentT = setTimeout(() => { if (sent !== null) { sent = null; say('No change yet. The company may not have read it; see Chat.'); } }, 12e5);
say(Y);
}).catch((e) => { sent = null; say('Not sent: ' + (e && e.message ? e.message : 'network error') + '.'); });
}
S.modeSet = (a, m, say) => !MW[m] || !repo() || !/^(all|main|[a-z])$/.test(a) || S.rejected() ? 'Not sent.' : sent !== null ? 'Already sent; waiting.'
: (send(a + ' ' + m, 'MODE ' + a.toUpperCase() + ' ' + MW[m], say), 'Sending...');
if (S.onStatus) S.onStatus.push(check);
})();
