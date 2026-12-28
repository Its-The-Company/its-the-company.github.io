---
layout: "default"
title: "Proposal: a key so the Mac mini can send New York train times to CloudKit"
section: "documents"
description: "May the Mac mini have a key of its own for PyWidget&#x27;s public CloudKit database?"
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/operations/' | relative_url }}">← Operations</a><a href="{{ '/documents/company/new-york-trains-key.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind blue">Plan</span><span>Day 68 · Mon Dec 28</span><span><code>ops/plans/new-york-trains-key.md</code></span></div><h1>Proposal: a key so the Mac mini can send New York train times to CloudKit</h1></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
## 1. The decision

May the Mac mini have a key of its own for PyWidget's public CloudKit database?

CloudKit takes records only from someone whose key was added on Apple's page. With one, the Mac mini can find out, with
made-up trains, whether CloudKit accepts 496 stations every minute for a day. If it does, anyone can make a widget with
New York train times and we rent no server (#609). It costs nothing, and no real train time is read or sent. Today no key
exists, nothing of this is under `rules/` yet, and nothing has been sent to Apple.

**What you do: about 7 minutes, in two visits, none of it at the Mac mini.**


<div class="tbl" role="region" tabindex="0" aria-label="Table 1: 1. The decision, scrolls sideways" data-n="1" style="--tw:844px" markdown="1">

| | Where | What | Time |
|---|---|---|---|
| 1 | This issue | Reply "approve". It adds one file, `rules/hooks/cloudkit-sign.swift`, once our running session ends. The Mac mini then makes the key, and we post its public half here: four lines, from BEGIN PUBLIC KEY to END PUBLIC KEY | 1 min, then the wait |
| 2 | **Your own computer, never the Mac mini:** icloud.developer.apple.com, signed in as the developer | CloudKit Database > `iCloud.app.pywidget` > Settings > Tokens & Keys. Add a server-to-server key (not an API token) named "Mac mini trains", paste the four lines, save, and copy the Key ID it shows | 5 min |
| 3 | This issue | Reply with the Key ID. We do the rest | 1 min |

</div>


- **Nothing you see or paste is secret.** The secret half is made inside the Mac mini's security chip, which gives it to
  nobody. No log, file, command or session of ours ever has it.
- **Why never on the Mac mini:** a sign-in there would stay open to our sessions, and your Apple Account can do far more
  than this key.
- **If step 2 won't take the four lines,** paste only the two in the middle. If it asks for a side, choose Development.
- **To start over, at any point:** delete the key on Apple's page, add the same four lines again, and reply with the new
  Key ID. The Mac mini never makes a second key over the first. Should a new one ever be needed, because Apple's page won't
  take the same lines twice or the chip can't open the old one, you delete the old one first: at the Mac mini, in the
  Keychain Access app, `cloudkit-trains`. That needs no Apple sign-in. We then post four new lines.

Kind: security

## 2. The options

A. Reply approve. The file at the end of this page is added, and steps 2 and 3 follow.
What happens next: we post the four lines here. After step 3 the Mac mini sends a round of made-up trains every minute, and
a day later we tell you whether CloudKit took them.

B. Reply no. No key is made and nothing is sent.
What happens next: New York trains for everyone wait for another way. The one we know is a rented server, $6.00 a month.

## 3. The recommendation

Approve. The file signs one kind of request, and you can make the key worthless in a minute from any browser.

**What the file does.** The program that sends the trains can't sign anything itself. It has to ask this file.

- **It reads what it signs.** The whole request goes in, and it signs only "write these train records, on the development
  side". It refuses a delete, any other record, and the live side that people's apps read. Real trains for real people will
  need you to change one word in it.
- **It answers only our jobs loop,** the program that starts the Mac mini's jobs by the clock. It asks macOS which program
  started it, all the way up, and it refuses a Claude session. It doesn't go by the marks a session carries, which could
  be cleared. It does go by the loop's name in macOS, and a session could give that name to another program: "It is not a
  wall", below, says what that would allow.
- **It has the chip make the key,** once, and keeps a sealed copy in the Keychain, which no other computer can use. If the
  Keychain gives any trouble, it makes nothing and replaces nothing.

Our sessions already can't edit anything in `rules/hooks/`, so no guard or setting changes with it. A later change to this
file waits for your approve as this one does.

**Before you approve, know this:**

- **Nothing tests this file or takes it back by itself.** The step that applies your approve runs no test on it, and if it
  goes wrong later nothing undoes it. It has a test of its own that runs with our others. A red one tells us and changes
  nothing.
- **It is not a wall.** It stops mistakes and a session in a hurry. The jobs our loop starts are ours to write, and
  a session could put another program under the loop's name. Either could have train records of its own signed, and this
  file signs nothing else. And a program running in the company's account could ask the Keychain and the chip itself, past
  this file. Apple says such a key reaches "the public database of a container as the developer who created the key", so at
  worst it could change or delete what is in our public database, perhaps on the live side too (Apple's pages don't say).
  It can't reach anyone's private data or shared boxes, your Apple Account or the App Store.
- **The four lines pass through our hands.** If other lines than the Mac mini's were ever added, its first round fails, and
  we ask you to delete that key.

**How it is taken back.** An approved change has no Revert button in the Reports tab, and the step that applies changes
takes no deletion. So:

- **Make the key worthless (you, 1 minute, any browser, the Mac mini on or off):** delete it on the same Tokens & Keys
  page. Apple then refuses whatever is signed with it, and the file has nothing left to do. This alone is enough.
- **Stop the sending (us):** we switch the job off, and a round under way ends within a minute.
- **Remove the file (you, 1 minute):** open it on GitHub and delete it.
- **Remove the made-up records (you, 2 minutes):** CloudKit Database > Development > Schema > Record Types > `AmperTrains` >
  Delete. Its records go with it.

## 4. The default

With no answer nothing is added, no key is made and nothing is sent to Apple.
Takes effect: never

## 5. The deadline

It blocks the day's trial with made-up trains, and after it New York train widgets for everyone. Nothing else waits.
Deadline: 2026-12-24 6:00 PM ET

## 6. Evidence

The design is [`pywidget/docs/design/transit-through-cloudkit.md`](../amper/transit-through-cloudkit.html), section 7. The file's test is
`tests/cloudkit_sign_test.py`.

- **Tried, on the Mac mini,** with throwaway keys from its chip and stand-ins for the Keychain and the jobs loop. It makes
  one key and gives the same four lines every time after. Its signatures hold against them. It refused 44 kinds of wrong
  request, a right one with a character changed at any place outside the record's name and text, and a right one cut short
  at any place. It refused to answer when anything but the loop had started it, a Claude session on the way included. With
  the Keychain locked, broken or silent it made nothing.
- **Not tried:** the real Keychain, the real jobs loop as the one that asks, and any request to Apple. Our guard keeps our
  sessions from asking the Keychain, so the loop's first start is the first try. If that fails there is no key, nothing is
  sent, and we come back here with the reason the file gave.
- **Not known about Apple's page:** what the button for this kind of key is called today (its page from 2016 says
  "Server-to-Server Keys", then "+"), whether it wants the BEGIN and END lines, whether it takes the same lines a second
  time, and whether the key reaches the live side too. Nor whether the first round makes the `AmperTrains` record type by
  itself, as an app's first save does. If it doesn't, we ask you for one more click: Record Types > "+", `AmperTrains`, with
  one field, `value`, a String.

## 7. How to answer

Reply approve, or no. The Key ID from step 3 comes later, in a reply of its own.

Revert rule: if it ever signs anything but train records, or answers a session, we switch the job off and ask you to delete
the key on Apple's page.

The one file this adds:

```diff
diff --git a/rules/hooks/cloudkit-sign.swift b/rules/hooks/cloudkit-sign.swift
new file mode 100644
--- /dev/null
+++ b/rules/hooks/cloudkit-sign.swift
@@ -0,0 +1,182 @@
+// Signs the train copier's requests to CloudKit with a key made in this Mac's security chip (T-11985; the plan is
+// ops/plans/new-york-trains-key.md). The Investors' file: like an amendment, a change to it waits for their approve.
+// Keep that word here. tools/apply_proposal.py never changes a file that holds it on its own.
+//
+//     /usr/bin/swift rules/hooks/cloudkit-sign.swift public    prints the key's public half, made the first time
+//     /usr/bin/swift rules/hooks/cloudkit-sign.swift sign      takes request bodies, one a line; prints the date, then
+//                                                              a signature for each
+//
+// The chip never gives out the secret half: not to this file, not to us. What it hands over is a sealed form that no
+// other computer can use, and that is what the Keychain keeps.
+//
+// When it refuses it prints nothing, says why in a few words of its own on standard error, and ends with 2 (not asked
+// by the jobs loop), 3 (a body that isn't the one kind it signs) or 4 (the key can't be made or used; it is never
+// replaced).
+import CryptoKit
+import Foundation
+import Security
+
+// The development side, which no app from the App Store reads. For the live side an Investor changes that one word.
+let path = "/database/1/iCloud.app.pywidget/development/public/records/modify"
+// The two programs it asks: launchd's for the jobs loop's process number, the Keychain's for the key's sealed form.
+let launchctl = "/bin/launchctl"
+let security = "/usr/bin/security"
+let item = ["-a", "pywidget", "-s", "cloudkit-trains"]
+
+typealias Key = SecureEnclave.P256.Signing.PrivateKey
+
+func refuse(_ code: Int32, _ why: String) -> Never {
+    FileHandle.standardError.write(Data("cloudkit-sign: \(why)\n".utf8))
+    exit(code)
+}
+
+/// Another program's exit code and what it printed. Its errors are dropped, and after 5 seconds it is ended.
+func run(_ program: String, _ arguments: [String], _ input: String = "") -> (code: Int32, text: String) {
+    let p = Process(), into = Pipe(), out = Pipe(), over = DispatchSemaphore(value: 0)
+    p.executableURL = URL(fileURLWithPath: program)
+    p.arguments = arguments
+    (p.standardInput, p.standardOutput, p.standardError) = (into, out, FileHandle.nullDevice)
+    p.terminationHandler = { _ in over.signal() }      // waitUntilExit() is 0.2 seconds late
+    do { try p.run() } catch { return (-1, "") }
+    DispatchQueue.global().asyncAfter(deadline: .now() + 5) { if p.isRunning { p.terminate() } }
+    try? into.fileHandleForWriting.write(contentsOf: Data(input.utf8))
+    try? into.fileHandleForWriting.close()
+    let said = out.fileHandleForReading.readDataToEndOfFile()
+    over.wait()
+    return (p.terminationReason == .exit ? p.terminationStatus : -1, String(decoding: said, as: UTF8.self))
+}
+
+// MARK: who asks
+
+/// The jobs loop's process number, from launchd, which started it.
+func jobsLoop() -> pid_t? {
+    for line in run(launchctl, ["list", "com.company.jobs"]).text.split(separator: "\n") {
+        let words = line.split { " \t=;".contains($0) }
+        if words.count == 2, words[0] == "\"PID\"" { return pid_t(words[1]) }
+    }
+    return nil
+}
+
+/// Whether the jobs loop started this, any number of steps up, with no Claude session on the way. It asks the system
+/// about real processes, not for the marks a session carries, which could be cleared, and a program cut loose from the
+/// one that started it is refused. But it knows the loop by its name in launchd: a session could register another
+/// program under that name, and that one would be taken for the loop.
+func theLoopAsked() -> Bool {
+    guard let loop = jobsLoop() else { return false }
+    var pid = getppid()
+    while pid > 1 {
+        var program = Array(repeating: CChar(0), count: 4 * Int(MAXPATHLEN)), about = proc_bsdinfo()
+        let size = Int32(MemoryLayout<proc_bsdinfo>.size)
+        guard proc_pidpath(pid, &program, UInt32(program.count)) > 0,
+              !String(cString: program).lowercased().contains("claude"),
+              proc_pidinfo(pid, PROC_PIDTBSDINFO, 0, &about, size) == size else { return false }
+        if pid == loop { return true }
+        pid = pid_t(about.pbi_ppid)
+    }
+    return false
+}
+
+// MARK: what it signs
+
+/// One request body, compared from its first byte to its last with the only kind it signs: 1 to 200 records of the type
+/// PWTrains, each written whole (`forceReplace`) with one text in it, as the copier spells them. No delete, no other
+/// record. It isn't read as JSON, because two readers can take one text two ways (a name given twice), and Apple might
+/// then carry out what this one never saw.
+struct Body {
+    let bytes: [UInt8]
+    var at = 0
+
+    mutating func has(_ text: String) -> Bool {
+        guard bytes[at...].starts(with: text.utf8) else { return false }
+        at += text.utf8.count
+        return true
+    }
+
+    mutating func name() -> Bool {
+        let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_".utf8, from = at
+        while at < bytes.count, letters.contains(bytes[at]) { at += 1 }
+        return (1...64).contains(at - from)
+    }
+
+    /// The inside of a JSON string: plain ASCII, with a backslash only where JSON has one.
+    mutating func text() -> Bool {
+        while at < bytes.count, bytes[at] != UInt8(ascii: "\"") {
+            guard (0x20...0x7e).contains(bytes[at]) else { return false }
+            if bytes[at] == UInt8(ascii: "\\") {
+                at += 1
+                guard at < bytes.count, "\"\\/bfnrtu".utf8.contains(bytes[at]) else { return false }
+                if bytes[at] == UInt8(ascii: "u") {
+                    let digits = "0123456789abcdefABCDEF".utf8
+                    guard at + 4 < bytes.count, bytes[at + 1...at + 4].allSatisfy(digits.contains) else { return false }
+                    at += 4
+                }
+            }
+            at += 1
+        }
+        return at < bytes.count
+    }
+
+    mutating func allowed() -> Bool {
+        guard has(#"{"operations":["#) else { return false }
+        var records = 0
+        repeat {
+            guard has(#"{"operationType":"forceReplace","record":{"recordType":"PWTrains","recordName":""#), name(),
+                  has(#"","fields":{"value":{"value":""#), text(), has(#""}}}}"#) else { return false }
+            records += 1
+        } while records < 200 && has(",")
+        return has(#"],"desiredKeys":[]}"#) && at == bytes.count
+    }
+}
+
+// MARK: the key
+
+/// The key, or nil when the Keychain says it has none (44). Any other trouble ends the program, so a Keychain that is
+/// only locked is never taken for one without a key.
+func kept() -> Key? {
+    let got = run(security, ["find-generic-password"] + item + ["-w"])
+    if got.code == 44 { return nil }
+    guard got.code == 0, let sealed = Data(base64Encoded: got.text.trimmingCharacters(in: .newlines)),
+          let key = try? Key(dataRepresentation: sealed) else {
+        refuse(4, "the Keychain or the chip gave no key (\(got.code))")
+    }
+    return key
+}
+
+/// A new key, once its sealed form is stored, read back and tried. The Keychain's program gets it on standard input, so
+/// it is never an argument, and adds it only where there is none.
+func made() -> Key {
+    let when = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly       // with the screen locked too, once signed in
+    guard let access = SecAccessControlCreateWithFlags(nil, when, .privateKeyUsage, nil),
+          let new = try? Key(accessControl: access) else { refuse(4, "this Mac's chip made no key") }
+    let sealed = new.dataRepresentation.base64EncodedString(), trial = Data("a trial".utf8)
+    _ = run(security, ["-i"], (["add-generic-password"] + item + ["-w", sealed]).joined(separator: " ") + "\n")
+    guard let key = kept(), let signature = try? key.signature(for: trial),
+          new.publicKey.isValidSignature(signature, for: trial) else { refuse(4, "the new key was not stored") }
+    return key
+}
+
+// MARK: the two questions
+
+signal(SIGPIPE, SIG_IGN)
+let asked = CommandLine.arguments.dropFirst()
+guard asked == ["public"] || asked == ["sign"] else { refuse(1, "ask it for public or sign") }
+guard theLoopAsked() else { refuse(2, "only the jobs loop may ask") }
+
+if asked == ["public"] {
+    print((kept() ?? made()).publicKey.pemRepresentation)
+} else {
+    let bodies = FileHandle.standardInput.readDataToEndOfFile().split(separator: UInt8(ascii: "\n"))
+    for bytes in bodies {
+        var body = Body(bytes: Array(bytes))
+        guard body.allowed() else { refuse(3, "it signs only whole records of train times") }
+    }
+    guard let key = kept() else { refuse(4, "there is no key yet") }
+    let date = ISO8601DateFormatter().string(from: Date())
+    var signatures: [String] = []
+    for bytes in bodies {
+        let message = "\(date):\(Data(SHA256.hash(data: bytes)).base64EncodedString()):\(path)"
+        guard let signature = try? key.signature(for: Data(message.utf8)) else { refuse(4, "the chip signed nothing") }
+        signatures.append(signature.derRepresentation.base64EncodedString())
+    }
+    print(([date] + signatures).joined(separator: "\n"))
+}
```
{% endraw %}

</div>
