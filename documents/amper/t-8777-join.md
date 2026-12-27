---
layout: "default"
title: "T-8777: the lines other files need"
section: "documents"
description: "12-26: all seven parts are in (branch gallery-joins-1226), so there is nothing here to apply; the code is the truth now."
---
<div class="crumbs" role="navigation" aria-label="Back"><a class="back" href="{{ '/documents/amper/design/' | relative_url }}">← Design &amp; Specs</a><a href="{{ '/documents/amper/t-8777-join.html' | relative_url }}" rel="bookmark">Permanent link</a></div>
<div class="page-head"><div class="kicker"><span class="kind grey">Design</span><span>Day 65 · Fri Dec 25</span><span><code>pywidget/docs/design/home-layouts-final/T-8777-join.md</code></span></div><h1>T-8777: the lines other files need</h1><div class="byline"><img class="avatar" src="{{ '/assets/portraits/pernille.svg' | relative_url }}" alt="Pernille" title="Pernille"><span>By <a href="{{ '/cast/pernille.html' | relative_url }}">Pernille</a>, Python runtime engineer</span></div></div>

<style>.doc-body{overflow-wrap:break-word}.doc-src{overflow-wrap:anywhere}.tbl[data-n~="1"] tr>:nth-child(1),.tbl[data-n~="2"] tr>:nth-child(2),.tbl[data-n~="3"] tr>:nth-child(3),.tbl[data-n~="4"] tr>:nth-child(4),.tbl[data-n~="5"] tr>:nth-child(5),.tbl[data-n~="6"] tr>:nth-child(6),.tbl[data-n~="7"] tr>:nth-child(7),.tbl[data-n~="8"] tr>:nth-child(8),.tbl[data-n~="9"] tr>:nth-child(9),.tbl[data-n~="10"] tr>:nth-child(10),.tbl[data-n~="11"] tr>:nth-child(11),.tbl[data-n~="12"] tr>:nth-child(12){min-width:0;overflow-wrap:normal}.tbl[data-o="1"] tr>:nth-child(1),.tbl[data-o="2"] tr>:nth-child(2),.tbl[data-o="3"] tr>:nth-child(3),.tbl[data-o="4"] tr>:nth-child(4),.tbl[data-o="5"] tr>:nth-child(5),.tbl[data-o="6"] tr>:nth-child(6),.tbl[data-o="7"] tr>:nth-child(7),.tbl[data-o="8"] tr>:nth-child(8),.tbl[data-o="9"] tr>:nth-child(9),.tbl[data-o="10"] tr>:nth-child(10),.tbl[data-o="11"] tr>:nth-child(11),.tbl[data-o="12"] tr>:nth-child(12){position:sticky;right:0;overflow-wrap:normal;background:var(--page);box-shadow:-1px 0 var(--line),-9px 0 8px -8px var(--sh)}</style>
<div class="doc-body" markdown="1">

{% raw %}
**12-26: all seven parts are in** (branch gallery-joins-1226), so there is nothing here to apply; the code is the truth now.

After Pernille's first reading (2026-12-25). Seven parts, each against the file as it was on that branch; nothing here had
been compiled or run. Apply one with:

```
awk '/^```diff A/{f=1;next} /^```/{f=0} f' pywidget/docs/design/home-layouts-final/T-8777-join.md | git apply --recount -
```

(`diff A`, `B`, `D`, `E`, `F` or `G`.) The app is written to compile without any of them.

- **A**: `GalleryView` hosts the picker, so the picker and the Gallery tab share one search and one Filters sheet.
- **B**: the Gallery's detail marks its Get while it runs. Until then the picker can't tell that one is under way (M3).
  Its lines no longer apply: the Gallery's one Get is `GalleryGetRoad.get` since T-13119, and `GalleryGet.make` is gone. The mark
  goes there, as branch p13-gallery-joins has it.
- **C** (two older UI tests find the search field) is in already.
- **D**: `GalleryGet`: the study widgets with their layers (H2), what Undo compares (M9), one copy from two Gets (M3).
- **E**: `LayoutEditorModel.placePremade` refuses a copy the person changed (M2) and says words.md's words.
- **F**: `LayoutReplaceSheet` opens the picker (M5).
- **G**: `LayoutDesignerUITests` for a widget that places at the tap. **It goes in with the picker**: without it, four of
  those tests fail.

A and B touch `GalleryView`, not the same lines, in either order. D, E, F and G can each go in alone. After any, run
`GalleryPickTests` and `LayoutPickerUITests`; after A or B also `GallerySearchUITests` and `GallerySectionsUITests`; after D
`GalleryGetTests`, `GalleryGetRunTests`, `StudyLayersTests` and `HomeScreenPlacementTests`; after E `HomeScreenPlacementTests`;
after F or G `LayoutDesignerUITests`.

`documents/app/gallery.md` still speaks of T-8777 as work to come (search it for the number); that page is part 12's. A
Gallery tile gets no VoiceOver actions: words.md section 6 drops them.

## A. The Gallery hosts the picker

```diff A
--- a/pywidget/ios/App/Gallery/GalleryView.swift
+++ b/pywidget/ios/App/Gallery/GalleryView.swift
@@ -411,3 +411,6 @@
     @Environment(\.widgetTapSheetNotice) private var sheetNotice
-    private var regular: Bool { GalleryLayout.isRegular(sizeClass, idiom: UIDevice.current.userInterfaceIdiom) }
+    /// T-8777: set when a layout opened this as its picker; it takes the bar and the front, and keeps this search.
+    @Environment(\.galleryPick) private var pick
+    private var regular: Bool {
+        pick == nil && GalleryLayout.isRegular(sizeClass, idiom: UIDevice.current.userInterfaceIdiom)
+    }
 
@@ -420,7 +423,9 @@
     var body: some View {
-        let results = model.results(query, filter: filter)
+        let results = pick?.results(query, filter: filter) ?? model.results(query, filter: filter)
         Group {
-            // Pernille's L3 (round 2): the empty state has no filters over it, on iPad either.
-            if regular, !model.shelf.isEmpty {
+            if let pick {
+                GalleryPickFront(pick: pick, model: model, query: $query, filter: $filter) { showsFilters = true }
+            } else if regular, !model.shelf.isEmpty {
+                // Pernille's L3 (round 2): the empty state has no filters over it, on iPad either.
                 HStack(alignment: .top, spacing: 0) {
@@ -433,10 +438,12 @@
         .searchable(text: $query, placement: .navigationBarDrawer(displayMode: .always),
-                    prompt: Text(verbatim: GalleryStrings["search.prompt"]))
+                    prompt: Text(verbatim: pick == nil ? GalleryStrings["search.prompt"] : LayoutAddWords.search))
         .searchFocused($searchFocused)
         // After Search the keyboard goes and the results show as tiles (frame 02, right).
         .onSubmit(of: .search) { searchFocused = false }
         .background(theme.color(.bgCanvas).ignoresSafeArea())
-        .navigationTitle(GalleryStrings["gal.title"])
+        .navigationTitle(pick?.title ?? GalleryStrings["gal.title"])
         .navigationBarTitleDisplayMode(.inline)
-        .toolbar(removing: GalleryLayout.barDrawsTitle(regular: regular, largeTitleGone: largeTitleGone) ? nil : .title)
+        .toolbar(removing: pick != nil || GalleryLayout.barDrawsTitle(regular: regular, largeTitleGone: largeTitleGone)
+                 ? nil : .title)
+        .modifier(GalleryPickBar(pick: pick))
         .tint(theme.color(.accent))
@@ -449,3 +456,4 @@
         .task(id: GalleryAnnounce(query: query, filter: filter, count: results.hits.count, ready: model.index != nil)) {
-            guard model.index != nil, searching || !filter.isEmpty else { return }
+            // The picker says its own count.
+            guard pick == nil, model.index != nil, searching || !filter.isEmpty else { return }
             try? await Task.sleep(for: .milliseconds(800))
@@ -465,3 +473,4 @@
         .sheet(isPresented: $showsFilters) {
-            GalleryFiltersSheet(filter: $filter, mode: $model.mode, index: model.index, showing: results.hits.count)
+            GalleryFiltersSheet(filter: $filter, mode: $model.mode, index: pick?.index ?? model.index,
+                                showing: results.hits.count)
                 .presentationDetents([.large])
diff --git a/pywidget/ios/App/Gallery/GalleryPickSize.swift b/pywidget/ios/App/Gallery/GalleryPickSize.swift
--- a/pywidget/ios/App/Gallery/GalleryPickSize.swift
+++ b/pywidget/ios/App/Gallery/GalleryPickSize.swift
@@ -224,29 +224,8 @@
 
-/// The one way into the picker (the seam). Until the join it hosts the front itself; after it, its body is
-/// `GalleryView().environment(\.galleryPick, pick)`.
+/// The one way into the picker (the seam): the Gallery, told what it is picking for.
 struct GalleryPickOpen: View {
     let pick: GalleryPick
-    @State private var model = GalleryModel()
-    @State private var query = ""
-    @State private var filter = GalleryFilter()
-    @State private var showsFilters = false
-    @Environment(\.appTheme) private var theme
 
     var body: some View {
-        GalleryPickFront(pick: pick, model: model, query: $query, filter: $filter) { showsFilters = true }
-            .searchable(text: $query, placement: .navigationBarDrawer(displayMode: .always),
-                        prompt: Text(verbatim: LayoutAddWords.search))
-            .background(theme.color(.bgCanvas).ignoresSafeArea())
-            .navigationTitle(Text(verbatim: pick.title))
-            .navigationBarTitleDisplayMode(.inline)
-            .tint(theme.color(.accent))
-            .modifier(GalleryPickBar(pick: pick))
-            .sheet(isPresented: $showsFilters) {
-                GalleryFiltersSheet(filter: $filter, mode: $model.mode, index: pick.index,
-                                    showing: pick.results(query, filter: filter).hits.count)
-                    .presentationDetents([.large])
-            }
-            .onWidgetTapLanding { _ in showsFilters = false }
+        GalleryView().environment(\.galleryPick, pick)
     }
 }
```

## B. The detail marks its Get

`getting` becomes a reading of the shared set, so the button, its spinner and "Add another copy" need no change.

```diff B
--- a/pywidget/ios/App/Gallery/GalleryView.swift
+++ b/pywidget/ios/App/Gallery/GalleryView.swift
@@ -1039,4 +1039,4 @@
     @State private var getProblem: String?
-    /// T-7894: a Get is under way (its design compiling); a tap meanwhile makes nothing.
-    @State private var getting = false
+    /// T-7894: a Get is under way (its design compiling), here or in this item's detail opened before; a tap makes nothing.
+    private var getting: Bool { GalleryTileGets.shared.making.contains(entry.id) }
     /// Pernille's T-4183 review (M): the send's lane line (GalleryGet.Sent.line), shown under the Get line.
@@ -1163,10 +1163,15 @@
         .onDisappear { model.closed(entry.id) }
         .task(id: entry.id) {
             // T-6652: a copy an earlier Get made shows as Added when the sheet opens, not only after a Get here.
             guard added == nil, GalleryGet.offered(entry.id, gates: ProStore.shared.gates) else { return }
             added = GalleryGet.copies(of: entry.id, store: .app).first
             if added != nil { nextName = GalleryGet.nextName(entry.name, store: .app) }
         }
+        // T-8777: a copy still being made as this opened shows as Added once it is made.
+        .onChange(of: getting) { _, now in
+            guard !now, added == nil, let made = GalleryGet.copies(of: entry.id, store: .app).first else { return }
+            added = made
+            nextName = GalleryGet.nextName(entry.name, store: .app)
+        }
         .sheet(isPresented: $showAdd) {
             GalleryAddSheet(name: entry.name, family: addFamily).presentationDetents([.medium])
         }
@@ -1351,7 +1356,7 @@
     private func get(then: @escaping @MainActor () -> Void = {}) {
         guard !getting else { return }
-        getting = true
+        GalleryTileGets.shared.making.insert(entry.id)
         Task { @MainActor in
-            defer { getting = false }
+            defer { GalleryTileGets.shared.making.remove(entry.id) }
             await getNow()
             if getProblem == nil { then() }
@@ -1361,32 +1366,14 @@
     @MainActor private func getNow() async {
-        let widgets = WidgetFolder.appGroupWidgets
         do {
-            let (copy, design) = try await GalleryGet.copyWithDesign(premade: entry.id, title: entry.name, store: .app,
-                                                                     widgets: widgets)
-            if case .skipped(let why) = design { NSLog("T-7894: Get made %@ without its layers: %@", entry.id, why) }
-            got = copy
-            added = copy.project
+            let made = try await GalleryGet.make(entry, model: model)
+            got = made.copy
+            added = made.copy.project
             nextName = GalleryGet.nextName(entry.name, store: .app)
             getProblem = nil
-            let sent = GalleryGet.send(copy, store: .app, saver: .app)
-            // T-6331: the copy keeps the Gallery's sample inputs, marked as samples; before its first run reads them.
-            GalleryGet.seedSamples(copy, premade: entry.id, store: .app)
-            let own = model.premade(entry.id).flatMap { p in
-                SettingsPageModel.folder(for: p.widgetID).map { PremadeSamples.hasSavedInput(p.name, folder: $0) }
-            } ?? false
-            GalleryGet.keepSample(copy, tree: GalleryGet.sampleDrawing(run: model.tree(entry.id), bundled: model.sample(entry.id),
-                                                                       ownValues: own), store: .app)
-            switch sent?.outcome {
-            case .wrote(let id, _), .moved(_, let id, _), .left(_, let id, _):
-                Task { _ = await WidgetWriter.app.scriptSaved(id) }
-            case .notAWidget, .refused, nil: break
-            }
-            gotLane = sent?.line
-            let said = GalleryStrings["got"].replacingOccurrences(of: "{name}", with: copy.project.name)
-            UIAccessibility.post(notification: .announcement, argument: [said, sent?.line].compactMap { $0 }.joined(separator: " "))
+            gotLane = made.lane
+            let said = GalleryStrings["got"].replacingOccurrences(of: "{name}", with: made.copy.project.name)
+            UIAccessibility.post(notification: .announcement, argument: [said, made.lane].compactMap { $0 }.joined(separator: " "))
         } catch {
             got = nil
             gotLane = nil
             getProblem = error.localizedDescription
```

## D. The study widgets' Get for a layout, and what Undo compares

A layout's Get makes its copy at once and the design follows (`designAfter`). Four changes:

- **Study widgets** (H2) go that way too, and `LayoutPickItem.listsStudy` turns true with it, which is the whole switch.
- **A study design that fails** leaves nothing to draw. The copy is removed if nobody has touched it, and the place then says
  its project was deleted, as it does for any deleted project (T-12681). A design that is not in the build at all is refused
  before anything is made, and the picker says the widget couldn't be added.
- **Undo** (M9) learns the copy's files right after the design is placed, and again after its sample is written. An edit, or
  an input set on its Page, made in between is the person's: Undo then keeps the copy.
- **Two Gets** (M3): the Gallery's Get looks for a new copy after its compile and makes no second. Draft words for Maren:
  "“Countdown” was just added to Projects, so no second copy was made."

```diff D
--- a/pywidget/ios/App/Gallery/GalleryGet.swift
+++ b/pywidget/ios/App/Gallery/GalleryGet.swift
@@ -66,9 +66,12 @@
         /// T-7894: its Builder design couldn't be written into the copy; the copy stays, its game alone (DesignStep).
         /// T-9863: a study widget has no game to fall back to, so it is Get's failure: nothing is made.
         case noDesign(String, String)
+        /// T-8777: another Get (a layout's) made a copy while this one's design compiled, so this one makes none.
+        case gotMeanwhile(String)
 
         var errorDescription: String? {
             switch self {
+            case .gotMeanwhile(let n): "“\(n)” was just added to Projects, so no second copy was made."
             case .notBundled(let n): "“\(n)” isn’t in this copy of PyWidget."
             case .noWidgetLine(let n): "“\(n)” can’t be copied yet: its widget line isn’t one PyWidget can change."
             case .sharedParts(let n): "“\(n)” can’t be copied yet: its shared parts aren’t ones PyWidget can build in."
@@ -535,9 +538,15 @@
             return (try plain(), .skipped(noCatalogWords))
         }
         let named = projectName(title, taken: (try? store.projects().map(\.name)) ?? [])
+        let had = Set(GalleryGet.copies(of: name, store: store).map(\.url.standardizedFileURL.path))
         let data = designData(premade: name, design: design, catalog: catalog, bundle: bundle)
         let compiled: BuilderCompile.Output
-        switch await compileDesign(design, data: data, named: named, compile: compile, wait: wait) {
+        let answer = await compileDesign(design, data: data, named: named, compile: compile, wait: wait)
+        // T-8777 (review M3): a layout may have got the same widget while this compiled. That copy is the one; no second.
+        if GalleryGet.copies(of: name, store: store).contains(where: { !had.contains($0.url.standardizedFileURL.path) }) {
+            throw Problem.gotMeanwhile(title)
+        }
+        switch answer {
         case .success(let out): compiled = out
         case .failure(let f):
             if study { throw Problem.noDesign(title, f.errorDescription ?? BuilderCompile.noAnswer) }
@@ -580,30 +589,50 @@
     /// `copyWithDesign` would have added it. The output keeps its name, so a layout that names the copy's widget
     /// (`<project>`, `<premade>`) still names it after the design step. A copy that is gone, renamed or changed before
     /// the compile answers keeps what it has (`skipped`); the design step never removes it.
+    /// T-8777: a study widget is Layers or nothing here too: a copy still as Get made it whose design fails is removed, and
+    /// a layout that names it says its project was deleted. `left` is told the copy's files as Get leaves them, right after
+    /// the design is placed and again after its sample is written, so Undo in between knows them for Get's own (review M9).
+    /// An edit made while the sample's run is on is the person's, and the second telling is then left out.
     static func designAfter(_ made: Copy, premade name: String, title: String, store: ProjectStore,
                             bundle: URL = AppBundle.url, designs: Bool? = nil,
                             catalog: BuilderCatalog? = BuilderCatalog.bundled,
                             compile: @escaping Compile = { await BuilderCompile.run($0) },
                             wait: Duration = designWait,
                             copies: BuilderCopies? = .app,
-                            sample: @escaping SampleRun = { await DataTestRun.run($0) }) async -> (copy: Copy, design: DesignStep) {
-        guard designs ?? PremadeDesigns.offered(name), let design = bundledDesign(name, bundle: bundle) else {
-            return (made, .none)
+                            sample: @escaping SampleRun = { await DataTestRun.run($0) },
+                            left: (@MainActor @Sendable (Fingerprint) -> Void)? = nil) async -> (copy: Copy, design: DesignStep) {
+        let study = isStudy(name, in: bundle)
+        let folder = made.project.url
+        let before = fingerprint(folder)
+        func failed(_ why: String) -> (copy: Copy, design: DesignStep) {
+            guard study, let before, fingerprint(folder) == before else { return (made, .skipped(why)) }
+            return (made, .skipped(why + undone(made, store: store)))
+        }
+        guard study || (designs ?? PremadeDesigns.offered(name)), let design = bundledDesign(name, bundle: bundle) else {
+            return study ? failed("its layers aren’t in this copy of PyWidget.") : (made, .none)
         }
-        guard let catalog else { return (made, .skipped(noCatalogWords)) }
+        guard let catalog else { return failed(noCatalogWords) }
         let data = designData(premade: name, design: design, catalog: catalog, bundle: bundle)
-        let before = fingerprint(made.project.url)
         switch await compileDesign(design, data: data, named: made.project.name, compile: compile, wait: wait) {
         case .success(let compiled):
-            guard let before, fingerprint(made.project.url) == before else {
+            guard let before, fingerprint(folder) == before else {
                 return (made, .skipped("the copy changed before its design was made."))
             }
             let placed = placeDesign(compiled, data: data, in: made, premade: name, title: title, store: store,
                                      catalog: catalog, copies: copies)
-            if placed.design == .added { await keepDesignSample(placed.copy, data: data, run: sample) }
+            // Read before the first wait, so nothing of the person's is in it.
+            let after = fingerprint(folder)
+            if case .skipped(let why) = placed.design { return failed(why) }
+            if let after { await left?(after) }
+            guard await keepDesignSample(placed.copy, data: data, run: sample), let after, let now = fingerprint(folder) else {
+                return placed
+            }
+            let own = DataSample.url(project: folder, name: data.source).pathComponents.suffix(2).joined(separator: "/")
+            func others(_ f: Fingerprint) -> [String: String] { f.files.filter { !$0.key.hasSuffix(own) } }
+            if others(now) == others(after) { await left?(now) }
             return placed
         case .failure(let f):
-            return (made, .skipped(f.errorDescription ?? BuilderCompile.noAnswer))
+            return failed(f.errorDescription ?? BuilderCompile.noAnswer)
         }
     }
 
@@ -611,21 +640,20 @@
 
     /// T-9429: `designAfter` for a Get that made its copy at once, in the app: when the design is the copy's one widget,
     /// its view is sent to the widget the copy's send made (the same key, the output's), so the placed widget draws the
-    /// design from then on; `then` is told the copy as the step left it. A design left out is logged, as the Gallery's
-    /// Get logs it, and the copy stays as it is.
+    /// design from then on; `left` is `designAfter`'s. A design left out is logged, as the Gallery's Get logs it, and the
+    /// copy stays as it is (a study widget's is removed, `designAfter`).
     @MainActor static func designFollows(_ copy: Copy, premade: String, title: String, store: ProjectStore,
-                                         then: (@MainActor (Copy) -> Void)? = nil) {
+                                         left: (@MainActor @Sendable (Fingerprint) -> Void)? = nil) {
         Task { @MainActor in
-            let (designed, step) = await designAfter(copy, premade: premade, title: title, store: store)
+            let (designed, step) = await designAfter(copy, premade: premade, title: title, store: store, left: left)
             switch step {
             case .added:
-                if PremadeDesigns.isTheWidget(premade) {
+                if PremadeDesigns.isTheWidget(premade) || isStudy(premade) {
                     switch send(designed, store: store, saver: .app)?.outcome {
                     case .wrote(let w, _), .moved(_, let w, _), .left(_, let w, _): _ = await WidgetWriter.app.scriptSaved(w)
                     case .notAWidget, .refused, nil: break
                     }
                 }
-                then?(designed)
             case .skipped(let why): NSLog("T-9429: %@ was got without its design: %@", premade, why)
             case .none: break
             }
@@ -960,7 +988,7 @@
         let store = ProjectStore.app
         let designed = Designed()
         let outside: @MainActor @Sendable (ProjectStore.Project, String) -> [String: [String: SettingsValue]] = { project, premade in
-            let owned = GalleryEntry.shelf().first { $0.id == premade }?.settings?.ownedKeys ?? []
+            let owned = GalleryEntry.gallery().first { $0.id == premade }?.settings?.ownedKeys ?? []
             guard !owned.isEmpty else { return [:] }
             let keys = WidgetActionSetting.outputs(project: project.url, store: store).compactMap {
                 $0.widget ?? ProjectSetupFacts.pendingKey($0, project: project, store: store)
@@ -972,19 +1000,27 @@
             return out
         }
         return GalleryDesignerGet(store: store, existing: { GalleryGet.copies(of: $0, store: store).first }, make: { premade, title in
-            let copy = try GalleryGet.copy(premade: premade, title: title, store: store, widgets: WidgetFolder.appGroupWidgets)
-            let sent = GalleryGet.send(copy, store: store, saver: .app)
+            // T-8777: a study widget is only its layers, so without them nothing is made, and its Python alone, which
+            // draws nothing, isn't sent: its design is, a moment later.
+            let study = GalleryGet.isStudy(premade)
+            if study, GalleryGet.bundledDesign(premade) == nil || BuilderCatalog.bundled == nil {
+                throw GalleryGet.Problem.noDesign(title, "its layers aren’t in this copy of PyWidget.")
+            }
+            let copy = try GalleryGet.copy(premade: premade, title: title, store: store, widgets: WidgetFolder.appGroupWidgets,
+                                           study: true)
+            let sent = study ? nil : GalleryGet.send(copy, store: store, saver: .app)
             GalleryGet.seedSamples(copy, premade: premade, store: store)
-            let entry = GalleryEntry.shelf().first { $0.id == premade }
+            let entry = GalleryEntry.gallery().first { $0.id == premade }
             GalleryGet.keepSample(copy, tree: entry?.sampleTree(), store: store)
             switch sent?.outcome {
             case .wrote(let w, _), .moved(_, let w, _), .left(_, let w, _):
                 Task { _ = await WidgetWriter.app.scriptSaved(w) }
             case .notAWidget, .refused, nil: break
             }
-            GalleryGet.designFollows(copy, premade: premade, title: title, store: store) { after in
-                designed.set(GalleryGet.fingerprint(after.project.url, inputs: outside(after.project, premade)),
-                             for: after.project.url)
+            // The inputs as Get sets them, read now: one the person sets while the design compiles is theirs.
+            let inputs = outside(copy.project, premade)
+            GalleryGet.designFollows(copy, premade: premade, title: title, store: store) { left in
+                designed.set(GalleryGet.Fingerprint(files: left.files, inputs: inputs), for: copy.project.url)
             }
             return copy
         }, delete: { try store.delete($0) }, outside: outside, designed: designed)
diff --git a/pywidget/ios/App/Layouts/LayoutAddSheet.swift b/pywidget/ios/App/Layouts/LayoutAddSheet.swift
--- a/pywidget/ios/App/Layouts/LayoutAddSheet.swift
+++ b/pywidget/ios/App/Layouts/LayoutAddSheet.swift
@@ -142,5 +142,5 @@
 
-    /// Whether the picker lists the Gallery's study widgets with its premades. The designer's Get can't copy one yet: its
-    /// copy would have no design and nothing to draw. T-8777-join.md part D gives that Get its study route and turns this on.
-    static let listsStudy = false
+    /// Whether the picker lists the Gallery's study widgets with its premades: a layout's Get copies one with its layers
+    /// (GalleryDesignerGet.app, GalleryGet.designAfter).
+    static let listsStudy = true
 
diff --git a/pywidget/ios/Tests/GalleryPickTests.swift b/pywidget/ios/Tests/GalleryPickTests.swift
--- a/pywidget/ios/Tests/GalleryPickTests.swift
+++ b/pywidget/ios/Tests/GalleryPickTests.swift
@@ -163,5 +163,6 @@
         for e in real { XCTAssertTrue(e.families.contains { LayoutPlacedWidget.size(ofFamily: $0) != nil }, e.id) }
-        // T-8777-join.md part D lists them, once the designer's Get can copy one with its layers.
-        XCTAssertFalse(LayoutPickItem.listsStudy)
-        XCTAssertEqual(real.filter { GalleryGet.isStudy($0.id) }.map(\.id), [], "its Get would make a copy with nothing to draw")
+        // Review H2: the Gallery's More widgets, each with a Home Screen size, are offered too.
+        let more = GalleryEntry.gallery().filter { e in
+            GalleryGet.isStudy(e.id) && e.families.contains { LayoutPlacedWidget.size(ofFamily: $0) != nil }
+        }
+        XCTAssertFalse(more.isEmpty)
+        XCTAssertEqual(real.filter { GalleryGet.isStudy($0.id) }.map(\.id), more.map(\.id))
     }
diff --git a/pywidget/ios/Tests/GalleryGetTests.swift b/pywidget/ios/Tests/GalleryGetTests.swift
--- a/pywidget/ios/Tests/GalleryGetTests.swift
+++ b/pywidget/ios/Tests/GalleryGetTests.swift
@@ -540,5 +540,64 @@
         XCTAssertEqual(chessStep, .none)
     }
 
+    /// T-8777 (review M3): a copy another Get made while this one's design compiled is the only one.
+    func testACopyMadeWhileTheDesignCompilesIsTheOnlyOne() async throws {
+        let store = try Self.indexedStore(root: root, support: root.deletingLastPathComponent().appendingPathComponent("Support"))
+        defer { try? fm.removeItem(at: store.outsideRecord) }
+        let fake = fakeCompile(Box(), output: "quote")
+        let into = widgets
+        let other: GalleryGet.Compile = { request in
+            _ = try? GalleryGet.copy(premade: "quote", title: "Quote of the day", store: store, widgets: into)
+            return await fake(request)
+        }
+        do {
+            _ = try await GalleryGet.copyWithDesign(premade: "quote", title: "Quote of the day", store: store, widgets: widgets,
+                                                    compile: other, copies: nil)
+            XCTFail("a second copy was made")
+        } catch {
+            XCTAssertEqual(error as? GalleryGet.Problem, .gotMeanwhile("Quote of the day"))
+        }
+        XCTAssertEqual(GalleryGet.copies(of: "quote", store: store).count, 1)
+    }
+
+    /// T-8777 (review M9): Undo compares the copy with what it is told here. It is told the design's files before the sample's
+    /// run, so an Undo during it takes the copy; and again after, unless the person edited the copy meanwhile.
+    func testTheDesignStepTellsItsFilesBeforeAndAfterTheSampleAndNeverAnEdit() async throws {
+        final class Told: @unchecked Sendable { var files: [GalleryGet.Fingerprint] = [] }
+        let copies = BuilderCopies(root: root.deletingLastPathComponent().appendingPathComponent("copies"))
+        let store = try Self.indexedStore(root: root, support: root.deletingLastPathComponent().appendingPathComponent("Support"))
+        defer { try? fm.removeItem(at: store.outsideRecord) }
+        let answer = """
+            {"schema": "data-test/1", "name": "quote", "call": "quote.layers(state)", "mode": "live", "duration_s": 0.01,
+             "returned": "mapping", "outputs": [{"name": "text", "present": true, "ok": true, "type": "text", "value": "Hi"}],
+             "extra": [], "ok": true, "sample_ok": true}
+            """
+        let report = try XCTUnwrap(DataTestReport.decode(Data(answer.utf8)))
+        for edits in [false, true] {
+            let made = try GalleryGet.copy(premade: "quote", title: "Quote of the day", store: store, widgets: widgets)
+            let folder = made.project.url
+            let told = Told()
+            let sample: GalleryGet.SampleRun = { _ in
+                XCTAssertEqual(told.files.count, 1, "told before the sample's run")
+                XCTAssertEqual(told.files.first, GalleryGet.fingerprint(folder), "the files as the design left them")
+                if edits {
+                    try? "# mine\n".write(to: folder.appendingPathComponent("quote.py"), atomically: true, encoding: .utf8)
+                }
+                return DataTestRun.Result(report: report)
+            }
+            let (_, step) = await GalleryGet.designAfter(made, premade: "quote", title: "Quote of the day", store: store,
+                                                         compile: fakeCompile(Box(), output: "quote"), copies: copies,
+                                                         sample: sample, left: { told.files.append($0) })
+            XCTAssertEqual(step, .added)
+            XCTAssertNotNil(DataSample.read(project: folder, name: "quote"), "the sample was written")
+            XCTAssertEqual(told.files.count, edits ? 1 : 2)
+            if edits {
+                XCTAssertNotEqual(told.files.last, GalleryGet.fingerprint(folder), "the edit is the person's: Undo keeps the copy")
+            } else {
+                XCTAssertEqual(told.files.last, GalleryGet.fingerprint(folder), "Undo takes the copy")
+            }
+        }
+    }
+
     /// L2 (the Operator's decision, until T-7914): only a test build adds a design that is not held. `designs: false`,
     /// what an App Store build's gate answers for one (PremadeDesigns.inThisBuild is false without PYWIDGET_TESTER_PRO,
diff --git a/pywidget/ios/Tests/StudyLayersTests.swift b/pywidget/ios/Tests/StudyLayersTests.swift
--- a/pywidget/ios/Tests/StudyLayersTests.swift
+++ b/pywidget/ios/Tests/StudyLayersTests.swift
@@ -339,5 +339,38 @@
     }
 
+    /// T-8777 (review H2): a layout's Get makes its copy at once and the layers follow. When they can't, the copy goes, for
+    /// it would draw nothing; one the person has changed meanwhile stays.
+    func testACopyMadeAtOnceGetsItsLayersOrIsRemoved() async throws {
+        let id = try XCTUnwrap(names.first)
+        let store = try store()
+        defer { try? fm.removeItem(at: store.outsideRecord) }
+        let copies = BuilderCopies(root: base.appendingPathComponent("copies"))
+        let made = try GalleryGet.copy(premade: id, title: "X", store: store, widgets: widgets, study: true)
+        let (after, step) = await GalleryGet.designAfter(made, premade: id, title: "X", store: store,
+                                                         compile: fakeCompile(GalleryGetTests.Box(), output: id), copies: copies,
+                                                         sample: { DataTestRun.Result(failed: "not here", mode: $0.mode) })
+        XCTAssertEqual(step, .added)
+        XCTAssertEqual(after.file.lastPathComponent, "widget.py", "it draws its layers")
+
+        let blank = try GalleryGet.copy(premade: id, title: "Y", store: store, widgets: widgets, study: true)
+        let (_, failed) = await GalleryGet.designAfter(blank, premade: id, title: "Y", store: store,
+                                                       compile: { _ in .failure(.failed("boom")) }, copies: copies)
+        guard case .skipped = failed else { return XCTFail("\(failed)") }
+        XCTAssertFalse(fm.fileExists(atPath: blank.project.url.path), "a copy that draws nothing is not left in Projects")
+
+        let mine = try GalleryGet.copy(premade: id, title: "Z", store: store, widgets: widgets, study: true)
+        let file = mine.file
+        let (_, kept) = await GalleryGet.designAfter(mine, premade: id, title: "Z", store: store, compile: { _ in
+            try? "# mine\n".write(to: file, atomically: true, encoding: .utf8)
+            return .failure(.failed("boom"))
+        }, copies: copies)
+        guard case .skipped = kept else { return XCTFail("\(kept)") }
+        XCTAssertEqual(try store.read(file), "# mine\n", "the person's own work is never removed")
+    }
+
     /// A copy that can't be removed is said, not dropped.
     func testAHalfMadeCopyThatCantBeRemovedIsSaidNotDropped() throws {
```

## E. A changed copy is refused, and words.md's notes

`LayoutEditorModel.placePremade`, `LayoutGotCard.undoneWords`, and three tests. The picker already does this for Replace.
Left to T-12678: "Added Tide at Page 1, …" for a widget of the person's own (`add`) is "Added Tide." in words.md, and
VoiceOver names the place the first time only; other tests hold that line for apps.

```diff E
--- a/pywidget/ios/App/Layouts/LayoutEditorModel.swift
+++ b/pywidget/ios/App/Layouts/LayoutEditorModel.swift
@@ -582,3 +582,3 @@
         do { got = try gallery.get(premade: premade, title: title) } catch {
-            say("\(title) couldn't be added: \(error.localizedDescription)")
+            say(LayoutAddWords.couldntAdd(title))
             return false
@@ -592,6 +592,11 @@
         }
-        if library.entries.first(where: { $0.project == got.projectID && $0.output == premade }) == nil {
+        // T-8777: a copy the person had is used only while it is still that widget and draws this size.
+        if let refused = copyRefusal(got, premade: premade, title: title, size: size) {
+            say(refused)
+            return false
+        }
+        if got.made {
             library.learn(.init(project: got.projectID, output: premade, title: title, projectName: got.project.name,
                                 tree: sample))
         }
@@ -609,5 +614,5 @@
                 gotCard = LayoutGotCard(got: got, title: title, spot: spot)
-                say("Added \(title) at \(LayoutWords.place(spot)), and to Projects.")
+                say("Added \(title), and put it in Projects.")
             } else {
-                say("Added \(title) at \(LayoutWords.place(spot)). It was in Projects already, so nothing new was added there.")
+                say("Added \(title). It was in Projects already.")
             }
@@ -735,5 +740,5 @@
         switch undone {
         case .removed: "Took \(title) off the layout and out of Projects."
-        case .kept: "Took \(title) off the layout. Its copy in Projects has changed since it was added, so it stays there."
+        case .kept: "Took \(title) off the layout. You changed its project, so it stays in Projects."
         case .gone: "Took \(title) off the layout."
         }
diff --git a/pywidget/ios/Tests/HomeScreenPlacementTests.swift b/pywidget/ios/Tests/HomeScreenPlacementTests.swift
--- a/pywidget/ios/Tests/HomeScreenPlacementTests.swift
+++ b/pywidget/ios/Tests/HomeScreenPlacementTests.swift
@@ -1102,5 +1102,5 @@
         XCTAssertTrue(m.placePremade("countdown", title: "Countdown", sample: nil, size: .small, at: p(0, 0, 0)))
         XCTAssertTrue(m.undo())
-        XCTAssertEqual(m.note, "Took Countdown off the layout. Its copy in Projects has changed since it was added, so it stays there.")
+        XCTAssertEqual(m.note, "Took Countdown off the layout. You changed its project, so it stays in Projects.")
         XCTAssertTrue(m.placePremade("quote", title: "Quote", sample: nil, size: .small, at: p(0, 0, 0)))
         XCTAssertNotNil(m.gotCard)
@@ -1116,8 +1116,22 @@
         let fake = FakeGet()
         fake.had["countdown"] = ProjectStore.Project(name: "Countdown", url: URL(fileURLWithPath: "/tmp/c"))
-        let m = designerModel(layout([[]]), fake)
+        let library = LayoutWidgetLibrary(entries: [.init(project: Self.project, output: "countdown", title: "Countdown",
+                                                          projectName: "Countdown", tree: nil)])
+        let m = LayoutEditorModel(layout: layout([[]]), library: library, gallery: fake) { _ in }
         XCTAssertTrue(m.placePremade("countdown", title: "Countdown", sample: nil, size: .small, at: p(0, 0, 0)))
         XCTAssertEqual(fake.made, [])
         XCTAssertNil(m.gotCard)
-        XCTAssertEqual(m.note, "Added Countdown at Page 1, row 1, place 1. It was in Projects already, so nothing new was added there.")
+        XCTAssertEqual(m.note, "Added Countdown. It was in Projects already.")
+    }
+
+    /// T-8777 (review M2): the copy's widget was renamed or removed, so the library has no such entry. None is made up.
+    @MainActor
+    func testACopyThePersonChangedIsNotPlacedAsTheGallerysWidget() {
+        let fake = FakeGet()
+        fake.had["countdown"] = ProjectStore.Project(name: "Countdown", url: URL(fileURLWithPath: "/tmp/c"))
+        let m = designerModel(layout([[]]), fake)
+        XCTAssertFalse(m.placePremade("countdown", title: "Countdown", sample: nil, size: .small, at: p(0, 0, 0)))
+        XCTAssertNil(m.layout.item(at: p(0, 0, 0)))
+        XCTAssertTrue(m.library.entries.isEmpty, "no entry made up")
+        XCTAssertEqual(m.note, LayoutAddWords.copyChanged("Countdown"))
     }
```

## F. Replace opens the picker

Widget, in "Replace with…", is one button that opens the same picker over the sheet (`LayoutWidgetPicker`, LayoutAddSheet.swift):
Your widgets, the Gallery's, the search and the filters, with the fit worked out as if the old thing were gone. Draft words
for Maren: "Choose a Widget…". No test uses the old rows (`layout.replace.widget.<output>`).

```diff F
--- a/pywidget/ios/App/Layouts/LayoutReplaceSheet.swift
+++ b/pywidget/ios/App/Layouts/LayoutReplaceSheet.swift
@@ -2,8 +2,7 @@
 
-/// "Replace with…" (T-7489): another widget, app or shortcut where this cell is. A widget for a widget keeps its size. It was
-/// in LayoutUsageView.swift until that screen went (T-12680).
+/// "Replace with…" (T-7489): another widget, app or shortcut where this cell is. A widget is chosen in the Gallery's picker,
+/// as Add's is (T-8777). It was in LayoutUsageView.swift until that screen went (T-12680).
 struct LayoutReplaceSheet: View {
     let model: LayoutEditorModel
     let spot: LayoutSpot
     @Environment(\.dismiss) private var dismiss
-    @Environment(\.appTheme) private var theme
 
@@ -16,5 +15,5 @@
     /// T-8852: empty, so a shortcut's name is one the person typed; a Shortcut tile's own name when it is the one replaced.
     @State private var shortcutName = ""
-    @State private var size = LayoutSize.small
+    @State private var picking = false
 
     init(model: LayoutEditorModel, spot: LayoutSpot) {
@@ -23,5 +22,4 @@
         switch model.layout.item(at: spot) {
-        case .widget(let w)?:
+        case .widget?:
             _mode = State(initialValue: .widget)
-            _size = State(initialValue: w.size)
         case .app(let t)?:
@@ -56,4 +54,9 @@
         }
         .accessibilityIdentifier("layout.replaceSheet")
+        .sheet(isPresented: $picking) {
+            LayoutWidgetPicker(model: model, spot: spot) { placed in
+                if placed { dismiss() } else { picking = false }
+            }
+        }
     }
 
@@ -87,20 +90,8 @@
     private var widgetSection: some View {
         Section {
-            Picker(selection: $size) {
-                ForEach(LayoutSize.ordered, id: \.self) { Text(verbatim: $0.title).tag($0) }
-            } label: { Text("Size") }
-            .pickerStyle(.segmented)
-            if model.library.entries.isEmpty {
-                Text("You have no widgets yet. Make one in Projects.").foregroundStyle(theme.color(.textSecondary))
-            }
-            ForEach(model.library.entries) { e in
-                Button { finish(.widget(LayoutWidget(project: e.project, output: e.output, size: size))) } label: {
-                    VStack(alignment: .leading, spacing: 2) {
-                        Text(verbatim: e.title).foregroundStyle(theme.color(.textPrimary))
-                        Text(verbatim: e.projectName).font(.footnote).foregroundStyle(theme.color(.textSecondary))
-                    }
-                }
-                .accessibilityIdentifier("layout.replace.widget.\(e.output)")
-            }
+            Button { picking = true } label: { Text("Choose a Widget…") }
+                .accessibilityIdentifier("layout.replace.widget")
+        } footer: {
+            Text(verbatim: LayoutAddWords.widgetLine)
         }
     }
diff --git a/pywidget/ios/UITests/LayoutDesignerUITests.swift b/pywidget/ios/UITests/LayoutDesignerUITests.swift
--- a/pywidget/ios/UITests/LayoutDesignerUITests.swift
+++ b/pywidget/ios/UITests/LayoutDesignerUITests.swift
@@ -526,5 +526,35 @@
         XCTAssertTrue(second.isSelected)
     }
 
+    /// T-8777 (review M5): Replace with… offers the Gallery's widgets, in the picker Add has.
+    func testReplaceWithAWidgetOpensThePicker() {
+        let app = launch(style: "light")
+        let cell = any(app, "layout.cell.p1.r1.c1")
+        XCTAssertTrue(cell.waitForExistence(timeout: 10))
+        cell.press(forDuration: 1.2)
+        let replace = app.buttons["Replace with…"].firstMatch
+        XCTAssertTrue(replace.waitForExistence(timeout: 5), "touch and hold gave no menu")
+        replace.tap()
+        let choose = any(app, "layout.replace.widget")
+        XCTAssertTrue(choose.waitForExistence(timeout: 10), "the sheet has no Choose a Widget: \(app.digest())")
+        choose.tap()
+        let search = app.searchFields.firstMatch
+        XCTAssertTrue(search.waitForExistence(timeout: 10), "no picker: \(app.digest())")
+        search.tap()
+        search.typeText("Countdown")
+        let tile = any(app, "layout.pick.premade.countdown")
+        XCTAssertTrue(tile.waitForExistence(timeout: 10), "the picker lists no Countdown: \(app.digest())")
+        tile.tap()
+        // More than one size fits where a Medium was, so it asks; with one it is placed by the tap.
+        let place = any(app, "layout.size.place")
+        if place.waitForExistence(timeout: 5) { place.tap() }
+        let named = NSPredicate(format: "label CONTAINS 'Countdown'")
+        expectation(for: named, evaluatedWith: any(app, "layout.cell.p1.r1.c1"))
+        waitForExpectations(timeout: 15)
+        XCTAssertFalse(any(app, "layout.replaceSheet").exists, "the sheet is still open")
+    }
+
     func testTouchAndHoldListsTheSixItemsLight() { touchAndHoldListsTheSixItems("light") }
     func testTouchAndHoldListsTheSixItemsDark() { touchAndHoldListsTheSixItems("dark") }
```

## G. The older UI tests, for a widget that places at the tap

At page 2, row 5, place 3 only a Small has room, so a tap places it with no size step (words.md section 6), and an own
widget's row has its project in its identifier now. The size step's test takes Word duel, which draws Medium only.

```diff G
--- a/pywidget/ios/UITests/LayoutDesignerUITests.swift
+++ b/pywidget/ios/UITests/LayoutDesignerUITests.swift
@@ -101,14 +101,9 @@
         yours.tap()
-        let own = app.descendants(matching: .any).matching(identifier: "layout.pick.own.widget").firstMatch
+        let own = ownWidget(app)
         XCTAssertTrue(own.waitForExistence(timeout: 10), "Yours lists none of the person's widgets")
         keep(app, "picker-yours")
         own.tap()
-        let small = any(app, "layout.size.small")
-        XCTAssertTrue(small.waitForExistence(timeout: 10), "no size step")
-        XCTAssertTrue(small.isSelected, "the best fit, Small, is chosen as the step opens")
-        keep(app, "size")
-        any(app, "layout.size.place").tap()
         let cell = any(app, "layout.cell.p2.r5.c3")
         XCTAssertTrue(cell.waitForExistence(timeout: 10), "the widget isn't on the place")
         XCTAssertTrue(cell.isSelected, "the placed widget is selected")
@@ -115,5 +110,11 @@
         keep(app, "placed")
     }
 
+    /// The first of the person's own widgets whose output is "widget" (T-8777: its project is in the identifier too).
+    private func ownWidget(_ app: XCUIApplication) -> XCUIElement {
+        app.descendants(matching: .any).matching(NSPredicate(
+            format: "identifier BEGINSWITH 'layout.pick.own.' AND identifier ENDSWITH '.widget'")).firstMatch
+    }
+
     func testAnyAppThenChooseAppLight() { anyAppThenChooseApp("light") }
     func testAnyAppThenChooseAppDark() { anyAppThenChooseApp("dark") }
@@ -178,10 +179,6 @@
         XCTAssertTrue(row.waitForExistence(timeout: 10), "search found no Countdown")
         keep(app, "picker-search")
+        // A Medium has no room here, so the tap places the Small.
         row.tap()
-        XCTAssertTrue(any(app, "layout.size.small").waitForExistence(timeout: 10))
-        let medium = any(app, "layout.size.medium")
-        XCTAssertTrue(medium.exists, "Countdown draws Medium too")
-        XCTAssertTrue(medium.value as? String != "Fits here", "a Medium has no room here and says why")
-        any(app, "layout.size.place").tap()
     }
 
@@ -437,9 +434,9 @@
         yours.tap()
-        let sky = app.descendants(matching: .any).matching(identifier: "layout.pick.own.widget").firstMatch
+        let sky = ownWidget(app)
         XCTAssertTrue(sky.waitForExistence(timeout: 10), "Yours doesn't list Sky's widget: \(app.digest())")
         sky.tap()
+        // Drawn before, it has more than one size that fits here and asks; never drawn, it is a Small and is placed.
         let place = any(app, "layout.size.place")
-        XCTAssertTrue(place.waitForExistence(timeout: 10), "no size step")
-        place.tap()
+        if place.waitForExistence(timeout: 5) { place.tap() }
         let cell = any(app, "layout.cell.p1.r1.c1")
         XCTAssertTrue(cell.waitForExistence(timeout: 10), "Sky's widget isn't on the place: \(app.digest())")
@@ -743,7 +740,11 @@
         XCTAssertTrue(search.waitForExistence(timeout: 10))
         search.tap()
-        search.typeText("Countdown")
-        let row = any(app, "layout.pick.premade.countdown")
-        XCTAssertTrue(row.waitForExistence(timeout: 10), "search found no Countdown")
+        // Medium only, and a Medium has no room here: Fits Here lists it once every size is shown, and its tap asks.
+        search.typeText("Word duel")
+        let all = any(app, "layout.pick.fitsOff")
+        XCTAssertTrue(all.waitForExistence(timeout: 10), "no Show All Sizes: \(app.digest())")
+        all.tap()
+        let row = any(app, "layout.pick.premade.wordduel")
+        XCTAssertTrue(row.waitForExistence(timeout: 10), "Show All Sizes lists no Word duel: \(app.digest())")
         row.tap()
         let why = any(app, "layout.size.why.medium")
```
{% endraw %}

</div>
