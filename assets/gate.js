// The sign-in page's script. On the private pages the build puts it in front of app.js, in the same file, and there it
// is the line to the worker (sw.js).
// The key is kept in sessionStorage for this tab, or in localStorage if remembered, and is sent only to the worker and
// to api.github.com. It is never put in an address, a message on the page or a log.
//
// Every sign-in and every Forget has a number, its turn. The newest is in localStorage, where all tabs see it; each tab
// marks its sessionStorage with the turn it belongs to. A tab whose mark is not the newest drops what it holds, so a
// key, a draft or a saved reply cannot outlast the sign-in it came with, in a sleeping tab or a copied one either.
(function () {
  'use strict';
  var KEY = 'company-chat-token', TRIED = 'site.gate', TURN = 'site.turn', SAY = 'site.say', STORE = 'site-private';
  var WARN_DAYS = 14, WAIT = 12000;
  var from = document.currentScript.src, base = new URL('../', from);
  var sw = navigator.serviceWorker, door = document.getElementById('gate'), hop = document.querySelector('[data-to]');
  var inside = !/\/gate\.js(\?|$)/.test(from);   // a private page: there this comes with app.js
  var SAID = {
    bad: 'That key no longer works (keys last 90 days). Make a new one.',
    repo: 'This key cannot see the company repository: under Repository access pick it, then Update.',
    limit: 'GitHub’s hourly limit is reached; try after ',
    offline: 'You are offline. Connect, then try again.',
    other: 'GitHub did not answer as expected. Try again in a moment.'
  };
  var GONE = {
    gone: 'This key is forgotten on this device.',
    left: 'Not everything is forgotten yet: another tab of this site did not answer. Close this site’s other tabs, then tap Forget this key.',
    stayed: 'Not everything is forgotten yet: this browser did not erase the saved copies. Tap Forget this key again, or clear this site’s data in the browser’s settings.'
  };

  // ---- What this device holds -----------------------------------------------------------------------
  var setItem = Storage.prototype.setItem, born, leaving = false, changed = 0;
  function put(s, k, v) { setItem.call(s, k, v); }
  function newest() { try { return +localStorage.getItem(TURN) || 0; } catch (e) { return 0; } }
  function clear(s) {
    for (var i = s.length; i--;) { var k = s.key(i); if (k !== TURN && k !== SAY) s.removeItem(k); }
  }
  function settle() {
    try {
      var t = newest();
      if (t === (+sessionStorage.getItem(TURN) || 0)) return;
      clear(sessionStorage);
      put(sessionStorage, TURN, t);
    } catch (e) { /* no storage: nothing is kept either */ }
  }
  function held() {
    settle();
    try {
      var t = sessionStorage.getItem(KEY), keep = !t;
      if (keep) t = localStorage.getItem(KEY);
      return { key: t || '', keep: !!t && keep, turn: newest(), inside: inside };
    } catch (e) { return { key: '', keep: false, turn: 0, inside: inside }; }
  }
  // A page that is on its way out saves nothing more: its drafts, marks and replies go with the key.
  function hush() { Storage.prototype.setItem = function () {}; }
  function begin() {
    var t = Math.max(Date.now(), newest() + 1);
    clear(localStorage); clear(sessionStorage);
    put(localStorage, TURN, t); put(sessionStorage, TURN, t);
    return (born = t);
  }

  // ---- The line to the worker -------------------------------------------------------------------------
  function tell(worker, message, ms) {
    return new Promise(function (ok) {
      var line = new MessageChannel();
      line.port1.onmessage = function (e) { ok(e.data); };
      if (ms) setTimeout(function () { ok(null); }, ms);
      worker.postMessage(message, [line.port2]);
    });
  }
  function theWorker() {
    if (!sw) return Promise.resolve(null);
    if (sw.controller) return Promise.resolve(sw.controller);
    return sw.getRegistration(base.href).then(function (r) { return r ? r.active || r.waiting || r.installing : null; });
  }
  // No worker: this page erases the copies itself. The other tabs hear of the new turn from localStorage.
  function alone() {
    return new Promise(function (ok) {
      var d = indexedDB.deleteDatabase(STORE);
      d.onsuccess = function () { ok(true); };
      d.onerror = d.onblocked = function () { ok(false); };
    }).then(function (done) { return caches.delete(STORE).then(function () { return { ok: done, left: 0 }; }); });
  }
  // Everything goes: the key, what was saved with it, the worker's copies, and every other tab's share. The answer is
  // 'gone' only when all of that is done; 'left' names a tab that did not answer, 'stayed' a copy still there.
  function drop(why) {
    if (inside) hush();
    var t = begin();
    return theWorker().then(function (w) { return w ? tell(w, { t: 'forget', turn: t, why: why }, WAIT) : alone(); }).then(function (r) {
      if (newest() === t) { clear(localStorage); clear(sessionStorage); }   // a line another tab wrote before it heard
      return caches.has(STORE).then(function (has) { return !r || !r.ok || has && newest() === t ? 'stayed' : r.left ? 'left' : 'gone'; });
    }).catch(function () { return 'stayed'; });
  }
  // This tab's sign-in is over, by another tab's doing: a private page goes back to the site's door.
  function moved(ms) {
    settle();
    born = newest();
    if (!inside || leaving) return;
    leaving = true;
    hush();
    setTimeout(function () { location.reload(); }, ms || 0);
  }
  function dropped(d) {
    var t = newest();
    if (t > d.turn) { if (born !== t) moved(); return; }
    if (d.why === 'new' && born === d.turn) return;   // opened with the new key already
    if (d.why !== 'new') {
      if (inside) hush();
      clear(localStorage);
    }
    if (t < d.turn) put(localStorage, TURN, d.turn);
    // After a refused key this page may be on its way elsewhere already: time for that, then the door.
    moved(d.why === 'bad' ? 1000 : 0);
  }

  settle();
  born = newest();
  addEventListener('storage', function (e) { if ((e.key === TURN || e.key === null) && newest() !== born) moved(); });
  // Every page with this script answers the worker when it asks for the key, after it has been restarted and on each
  // move to another page, and when it says that the key is gone. A page that stays silent is opened again by the worker.
  if (sw) {
    sw.addEventListener('message', function (e) {
      var d = e.data || {}, port = e.ports[0];
      if (!port) return;
      if (d.t === 'key?') port.postMessage(held());
      if (d.t === 'drop') { dropped(d); port.postMessage({ stays: !leaving }); }
    });
    sw.startMessages();
  }

  // A share link (s/issue.html#12) says only what it is, then goes to the real address, signed in or not.
  if (hop && !inside) {
    var id = /^#[A-Za-z0-9._=-]+$/.test(location.hash) ? location.hash : '', to = hop.getAttribute('data-to');
    location.replace(new URL(to === 'reports/' && id ? to + id.slice(1) : to + id, base));
    return;
  }

  if (inside) {
    // The reload that follows a sign-in would keep the sign-in page's scroll, the top: go to the part the address names.
    try {
      if (sessionStorage.getItem(TRIED) && location.hash.length > 1) {
        addEventListener('load', function () {
          var part = document.getElementById(location.hash.slice(1));
          if (part) part.scrollIntoView();
          // Only now: set back before the load ends, the browser restores the top after all.
          setTimeout(function () { history.scrollRestoration = 'auto'; });
        });
      } else history.scrollRestoration = 'auto';
      sessionStorage.removeItem(TRIED);
    } catch (e) { /* no storage: the page opens at its top */ }
    var out = function (why) {
      if (leaving) return;
      leaving = true;
      drop(why).then(function (r) {
        put(sessionStorage, SAY, why !== 'bad' ? GONE[r] : r === 'gone' ? SAID.bad : SAID.bad + ' ' + GONE[r]);
        location.reload();
      });
    };
    // app.js calls these when the reader saves or forgets a key, and when GitHub refuses the one it has.
    window.CompanyGate = {
      forget: function () { out(''); },
      // Not for a read that left with the key before: a new one is checked by the worker.
      bad: function () { if (Date.now() - changed > 5000) out('bad'); },
      save: function (t, keep) {
        if (leaving) return;
        if (!t) return out('bad');
        var fresh = held().key !== t;
        if (fresh) begin();
        else [sessionStorage, localStorage].forEach(function (s) { s.removeItem(KEY); });
        put(keep ? localStorage : sessionStorage, KEY, t);
        changed = Date.now();
        theWorker().then(function (w) { if (w) tell(w, { t: 'signin', key: t, keep: keep, turn: born, fresh: fresh }); });
      }
    };
    addEventListener('pageshow', function (e) { if (e.persisted && (newest() !== born || !held().key)) location.reload(); });
    if (sw && sw.controller) tell(sw.controller, { t: 'state' }).then(warn);
    return;
  }
  if (!door) return;

  // Said early, when GitHub lets the page read the date the key runs out.
  function warn(r) {
    var t = r && r.expires, main = document.getElementById('main');
    if (!t || !main) return;
    var d = new Date(t.replace(' UTC', 'Z').replace(/ ([+-]\d\d)(\d\d)$/, '$1:$2').replace(' ', 'T'));
    if (isNaN(d) || d - Date.now() > WARN_DAYS * 864e5) return;
    var p = document.createElement('p'), a = document.createElement('a');
    p.className = 'notice key-ends';
    p.textContent = 'Your GitHub key runs out on ' + d.toLocaleDateString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric' }) + '. ';
    a.href = 'https://github.com/settings/personal-access-tokens';
    a.textContent = 'Make a new one';
    p.appendChild(a);
    main.insertBefore(p, main.firstChild);
  }

  // ---- The sign-in page ---------------------------------------------------------------------------
  function byId(x) { return document.getElementById(x); }
  var form = byId('gate-form'), field = byId('gate-key'), keep = byId('gate-keep'), say = byId('gate-say');
  var again = byId('gate-again'), forget = byId('gate-forget'), how = byId('gate-how');
  var repo = door.getAttribute('data-repo') || '', owner = repo.split('/')[0];
  var NOSW = 'Open this in Safari or Chrome, not a private window.';
  byId('gate-new').href = 'https://github.com/settings/personal-access-tokens/new?name=company%20site%20chat&description=The%20Company%20site&target_name=' +
    encodeURIComponent(owner) + '&expires_in=90&issues=write&contents=read&actions_variables=read';

  function show(text, what) {
    say.textContent = text;
    say.hidden = !text;
    form.hidden = how.hidden = !what.form;
    again.hidden = !what.again;
    forget.hidden = !what.forget;
  }
  if (!sw || !window.caches || !window.indexedDB) { show(NOSW, {}); return; }
  var ready = sw.register(new URL('sw.js', base).href, { scope: base.pathname, updateViaCache: 'none' }).then(function () { return sw.ready; });
  function worker(message) { return ready.then(function (reg) { return tell(reg.active, message); }); }
  function none() { show(NOSW, {}); }

  // The worker has read this very page with the key, so a reload now shows it, at the address and # asked for.
  function go() {
    var last = {};
    try { last = JSON.parse(sessionStorage.getItem(TRIED)) || {}; } catch (e) { /* first try */ }
    if (last.at === location.pathname && Date.now() - last.when < 20000) return show('This page did not open. Try again.', { again: true, forget: true });
    put(sessionStorage, TRIED, JSON.stringify({ at: location.pathname, when: Date.now() }));
    history.scrollRestoration = 'manual';
    location.reload();
  }
  function refused() {
    return drop('bad').then(function (r) {
      show(r === 'gone' ? SAID.bad : SAID.bad + ' ' + GONE[r], { form: true, forget: r !== 'gone' });
    });
  }
  function open(h) {
    show('Opening…', {});
    worker({ t: 'signin', key: h.key, keep: h.keep, turn: h.turn, fresh: h.fresh, rel: location.pathname.slice(base.pathname.length) }).then(function (r) {
      if (r.ok) return go();
      if (r.why === 'bad') return refused();
      if (r.why === 'gone') return show('', { form: true });   // forgotten in another tab meanwhile
      var text = SAID[r.why] || SAID.other;
      if (r.why === 'limit') text += new Date(r.at).toLocaleTimeString('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }) + ' ET.';
      show(text, { again: true, forget: true });
    }, none);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = field.value.trim();
    if (!t) return field.focus();
    if (!/^[A-Za-z0-9_]+$/.test(t)) return show('That is not a GitHub key: one starts github_pat_ and has no spaces.', { form: true });
    begin();
    put(keep.checked ? localStorage : sessionStorage, KEY, t);
    field.value = '';
    open({ key: t, keep: keep.checked, turn: born, fresh: true });
  });
  again.addEventListener('click', function () { sessionStorage.removeItem(TRIED); open(held()); });
  forget.addEventListener('click', function () {
    show('Forgetting…', {});
    drop('').then(function (r) { show(GONE[r], { form: true, forget: r !== 'gone' }); });
  });
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

  keep.checked = !!navigator.standalone;
  var h = held(), word = sessionStorage.getItem(SAY) || '';
  sessionStorage.removeItem(SAY);
  if (h.key) return open(h);
  show(word, { form: true, forget: /Not everything/.test(word) });
  // No key here. Another tab may have one, and then this page opens with it. If none has, nothing it left may stay:
  // not on the device, and not in a private page still open. A tab that says nothing may hold it, so it is left alone.
  worker({ t: 'missing' }).then(function (r) {
    if (held().key || form.hidden) return;
    if (r.held) return go();
    if (r.bad && !word) show(word = SAID.bad, { form: true });
    if (r.silent || word) return;
    drop('missing').then(function (d) { if (d !== 'gone' && !held().key && !form.hidden) show(GONE[d], { form: true, forget: true }); });
  }, none);
})();
