---
layout: "default"
title: "T-14070 hand-off: a lock fix that is written but has no green Mac mini run"
section: "documents"
description: "From T-13900 (Odalys wrote the fix; the Operator of lane a4 wrote this note, 2026-12-27 17:00 ET). The patch below is not applied anywhere. It goes on top of T-13900&#x27;s commit f379406baa (&quot;the seven test files a MacBook\u2026"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/t-14070-handoff.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 67 · Sun Dec 27</span><span><code>ops/plans/T-14070-handoff.md</code></span></div><h1>T-14070 hand-off: a lock fix that is written but has no green Mac mini run</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/odalys.svg' | relative_url }}" alt="Odalys" title="Odalys"><span>By <a href="{{ '/cast/odalys.html' | relative_url }}">Odalys</a>, Process and operations engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
From T-13900 (Odalys wrote the fix; the Operator of <span title="One numbered piece of research into one area of ideas. Each lane has its own file.">lane</span> a4 wrote this note, 2026-12-27 5:00 PM ET). The patch below is not
applied anywhere. It goes on top of T-13900's commit f379406baa ("the seven test files a MacBook job was red at pass in a
copy of that job"; its hash changes when it lands), so start once that is on main.

## What is known

- The red row: `tests/xc_lock_test.py`, "after <span title="A test written in advance. If it fires, we drop the idea.">kill</span> -9 the waiter runs within 2.5 s". On the MacBook it was red from load:
  shell A was killed before its build had begun. In a copy of the job under the runner's sandbox profile, 30 at once, it was
  red 53 of 60 with the `xc_lock.py` from before T-13900 and 54 of 60 with the one after it. Neither count is of this patch.
- The patch mends another fault, found on the way, where `/bin/ps` is refused and `tests/ps_standin.py` answers: a shell that
  died while its holder looked at the compilers kept the lock until the look was over (1.7 to 5.2 s with a slowed stand-in;
  0.2 to 0.7 s with the patch). The looks get a thread of their own.
- With the patch, in the sandboxed copy: xc_lock 34 of 34, xc_stall 40, xc_hang 30, ps_standin 31.
- With the patch, on the Mac mini: xc_stall 40, xc_hang 30 and ps_standin 37 green. xc_lock was red twice, 33 of 34 each
  time, on two different rows with a time limit:
  - 4:10 PM, load 18 to 28: "second waited about A's build", 3.8 s, limit 3.0.
  - 4:58 PM, load 35 to 42: "after kill -9 the waiter runs within 2.5 s", 2.74 s.
- The first of those rows, old and patched `xc_lock.py` in turn, 11 rounds each at load 19 to 24: median wait 2.50 s for both,
  longest 3.00 s old and 2.70 s patched. So that red looks like load. The kill row was not compared this way on the Mac mini.

## To do

1. Make the two rows say the same on a busy machine without a longer limit on the release: kill A only once its build has
   started (its line in the trace), and judge B's wait against A's own measured build time.
2. Apply the patch (`git apply` on the block below), run xc_lock, xc_stall, xc_hang and ps_standin here and in a sandboxed copy.
3. Its last part corrects Odalys's memory: six of T-13900's mends were waiting on the archived branch, not seven.
4. Say in the commit that f379406baa also took xc_stall_test's waits from 5 s to up to 20 s on the Mac mini.

## The patch

```diff
diff --git a/.claude/agent-memory/odalys/short-test-runs.md b/.claude/agent-memory/odalys/short-test-runs.md
index 651047d5eb..f352e82b5e 100644
--- a/.claude/agent-memory/odalys/short-test-runs.md
+++ b/.claude/agent-memory/odalys/short-test-runs.md
@@ -22,4 +22,9 @@ A MacBook job's copy (T-13800, T-13900, 12-27) has no .git, no /bin/ps and no ~/
 copy under the runner's own sandbox profile before mending: a space in my copy's path made reds the real job never had. For a
 red there, ask first whether the tool is wrong too: `xc_lock.py` was. For one row red under load, look for a short limit that
 turns "slow" into another answer (a 1 s log probe read as a dead drive), not only at the row's own wait. And look in the
-sibling lines' notes and refs/archive/parked/ first: T-13900's seven mends were already written there and never landed.
+sibling lines' notes and refs/archive/parked/ first: six of T-13900's seven mends were already written there and never landed
+(xc_hang was mended on main by 1e5594bb09).
+
+xc_lock_test's "after kill -9" row, red once on the MacBook (T-13900, 12-27): load, not my change. The job's trace had no start
+of A, so A was killed before its build began and the row mostly timed B's own start. Read what a red row's data lacks first. Then
+run old and new side by side at a rising load, in both orders: 53 of 60 red with the old file, 54 of 60 with the new.
diff --git a/tests/ps_standin_test.py b/tests/ps_standin_test.py
index 9dec4fef5b..36d195f6f0 100644
--- a/tests/ps_standin_test.py
+++ b/tests/ps_standin_test.py
@@ -37,7 +37,9 @@ def stand(*a):
 
 def main():
     # two children with known arguments; the second runs a script with a newline in it, as `python3 -c` often does
+    born = time.time()
     kid = subprocess.Popen(["/bin/sleep", "97"])
+    there = time.time()
     script = "import time\ntime.sleep(97)"
     kid2 = subprocess.Popen([sys.executable, "-I", "-c", script])
     try:
@@ -113,13 +115,17 @@ def main():
             time.sleep(0.5)
             os.kill(stopped.pid, signal.SIGSTOP)
             time.sleep(0.2)
+            asked = time.time()
             got = {p.pid: stand("-o", "nice=,stat=,uid=,pgid=,etime=", "-p", str(p.pid))[1].split()
                    for p in (nicer, ended, stopped, kid)}
+            # T-13900: the child's age by this test's own clock, in whole seconds; "under 20 s" was red on a slow machine
+            m = re.fullmatch(r"(\d\d):(\d\d)", (got[kid.pid] + [""] * 5)[4])
+            aged = m is not None and asked - there - 1 <= int(m[1]) * 60 + int(m[2]) <= time.time() - born + 1
             uid, grp = str(os.getuid()), str(os.getpgrp())
             check("nice, stat (Z ended, T stopped, ? alive), uid, pgid, and etime as mm:ss",
                   # nice -n 7 adds to this suite's own level and stops at 20: 7 on the Mac mini, 17 in a MacBook job
                   got[nicer.pid][:4] == [str(min(os.getpriority(os.PRIO_PROCESS, 0) + 7, 20)), "?", uid, grp] and got[ended.pid][1:2] == ["Z"]
-                  and got[stopped.pid][1:2] == ["T"] and re.fullmatch(r"00:0\d|00:1\d", got[kid.pid][4]) is not None, got)
+                  and got[stopped.pid][1:2] == ["T"] and aged, got)
             check("etime past an hour and past a day", [ps_standin.elapsed(s) for s in (59, 3661, 90061)]
                   == ["00:59", "01:01:01", "01-01:01:01"])
             # T-13800: state is stat's other name; time is the processor time used, as xc_lock.py and stop_stuck.py read it
diff --git a/tests/xc_lock_test.py b/tests/xc_lock_test.py
index 7ce8354fb7..5b60974dc9 100644
--- a/tests/xc_lock_test.py
+++ b/tests/xc_lock_test.py
@@ -25,6 +25,24 @@ exit "${FAKE_EXIT:-0}"
 """
 
 
+# xc_lock.py with one of its functions made to take 60 s at its Nth call: python3 -c SLOW_LOOK FILE MARK NAME N ARGS...
+SLOW_LOOK = """
+import importlib.util, sys, time
+file, mark, name, nth = sys.argv[1:5]
+spec = importlib.util.spec_from_file_location("xc_lock_slow", file)
+m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
+real, calls = getattr(m, name), []
+def slow(*a):
+    calls.append(1)
+    if len(calls) == int(nth):
+        open(mark, "w").close()
+        time.sleep(60)
+    return real(*a)
+setattr(m, name, slow)
+sys.exit(m.main(sys.argv[5:]))
+"""
+
+
 def check(name, ok, got=None):
     global PASS, FAIL
     if ok:
@@ -178,6 +196,27 @@ def main():
         except subprocess.TimeoutExpired:
             h.kill(); rc = "hung"
         check("holder exits after its parent", rc == 0, rc)
+        # 7. T-13900: a shell that dies while its holder looks at the compilers frees the lock then, not when the look ends.
+        # The look is made to take 60 s, so that 15 s tells the two apart on a slow machine too.
+        for what, slow in (("its first look", "compilers 1"), ("a later look", "compilers 2"), ("the read of its log", "probe 1")):
+            r = fresh(); dirs.append(r)
+            lk, acq, mark, log = (os.path.join(r, n) for n in ("solo.lock", "acq", "mark", "build.log"))
+            open(log, "w").close()
+            parent = subprocess.Popen(["sleep", "90"])
+            h = subprocess.Popen([sys.executable, "-c", SLOW_LOOK, os.path.join(SRC, "xc_lock.py"), mark, *slow.split(),
+                                  lk, acq, str(parent.pid)], env=env(r, XC_LOCK_LOG=log, XC_LOCK_CHECK_S=0.3))
+            for _ in range(300):
+                if os.path.exists(mark) and os.path.exists(acq):
+                    break
+                time.sleep(0.1)
+            check("slow look: the holder is in %s" % what, os.path.exists(mark) and h.poll() is None, h.poll())
+            parent.kill(); parent.wait()
+            t_kill = time.time()
+            try:
+                rc = h.wait(timeout=15)
+            except subprocess.TimeoutExpired:
+                h.kill(); h.wait(); rc = "still held after %.0f s" % (time.time() - t_kill)
+            check("a shell that dies during %s frees the lock" % what, rc == 0 and not os.path.exists(lk + ".holder"), rc)
         # 4. T-1897 (T-1878 L4): lanes on, a lock file other than the machine's is refused unless the fixture marker is set
         r = fresh(); dirs.append(r)
         shutil.copy(os.path.join(SRC, "personal_claims.py"), os.path.join(r, "tools", "personal_claims.py"))
diff --git a/tools/xc_lock.py b/tools/xc_lock.py
index 9c51d93468..dc9749ba70 100644
--- a/tools/xc_lock.py
+++ b/tools/xc_lock.py
@@ -51,6 +51,7 @@ import json
 import os
 import signal
 import sys
+import threading
 import time
 
 TICKET_STALE_S = 10.0
@@ -343,6 +344,30 @@ def drop_own_record(lock, me):
         drop(lock + ".holder")
 
 
+def watch(lock, me, ppid, log, check_s, guard, ended):
+    """The holder's looks at its own compilers (T-12527), for as long as it holds the lock. T-13900: in a thread of their
+    own. One look is a ps and a read of the log, which may take 10 and 15 s, and while the holder made them itself a shell
+    that died in the middle kept the lock until the look was over."""
+    looked, before, moved, size = time.time(), compilers(ppid), time.time(), None
+    while True:
+        time.sleep(0.5)
+        now = time.time()
+        if now - looked < check_s:
+            continue
+        after = compilers(ppid)
+        got, hung = probe([log], env_s("XC_LOCK_PROBE_S", PROBE_S))   # a child reads it: the drive may hang
+        if hung:
+            return        # one stuck child, not one a look; the waiters judge from here on
+        got = got.get(log)
+        if got and got[0] != size:
+            size, moved = got[0], now
+        if got and busy(before, after, now - looked) and now - moved < env_s("XC_LOCK_BUSY_MAX_S", BUSY_MAX_S):
+            with guard:
+                if not ended:
+                    note([lock, str(me)])
+        looked, before = now, after
+
+
 def main(argv):
     if argv[:1] == ["note"]:
         return note(argv[1:])
@@ -408,27 +433,21 @@ def main(argv):
                                             "paths": []}))
     except OSError:
         pass
-    signal.signal(signal.SIGTERM, lambda *_: (drop_own_record(lock, me), os._exit(0)))
+    guard, ended = threading.RLock(), []      # the record is dropped for good: a look that ends late writes no new one
+
+    def let_go():
+        with guard:
+            ended.append(1)
+            drop_own_record(lock, me)
+
+    signal.signal(signal.SIGTERM, lambda *_: (let_go(), os._exit(0)))
     write(acq, "held %.1f" % (time.time() - t0))
     log = os.environ.get("XC_LOCK_LOG", "")
-    looked, before, moved, size = time.time(), compilers(ppid) if log else {}, time.time(), None
+    if log:
+        threading.Thread(target=watch, args=(lock, me, ppid, log, check_s, guard, ended), daemon=True).start()
     while alive(ppid):
         time.sleep(0.5)
-        now = time.time()
-        if not log or now - looked < check_s:
-            continue
-        after = compilers(ppid)
-        got, hung = probe([log], env_s("XC_LOCK_PROBE_S", PROBE_S))   # a child reads it: the drive may hang
-        if hung:
-            log = ""      # one stuck child, not one a look; the waiters judge from here on
-            continue
-        got = got.get(log)
-        if got and got[0] != size:
-            size, moved = got[0], now
-        if got and busy(before, after, now - looked) and now - moved < env_s("XC_LOCK_BUSY_MAX_S", BUSY_MAX_S):
-            note([lock, str(me)])
-        looked, before = now, after
-    drop_own_record(lock, me)
+    let_go()
     return 0
 
 
```
{% endraw %}

</div>
