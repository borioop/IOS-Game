import SwiftUI
import WebKit
import UIKit
import WidgetKit
import CoreText
import StoreKit

@main
struct SzatniaApp: App {
    @StateObject private var stage = Stage()

    var body: some Scene {
        WindowGroup {
            ZStack {
                Color("Launch")
                // The picture of the launch screen stays until the game draws over it.
                Image(decorative: "Logo")
                GameView(stage: stage)
            }
            // Edge to edge: the pages keep clear of the cutout and the home bar
            // themselves with env(safe-area-inset-…).
            .ignoresSafeArea()
            .statusBarHidden()
            // An arrow pulled to the edge must not close the game. Hiding the home
            // bar as well would switch this off.
            .defersSystemGestures(on: stage.match ? .vertical : [])
            .preferredColorScheme(.dark)
        }
    }
}

// What the app has to know about the page: is a match being played?
@MainActor
private final class Stage: ObservableObject {
    @Published var match = false {
        didSet { UIApplication.shared.isIdleTimerDisabled = match }
    }
}

@MainActor
private struct GameView: UIViewRepresentable {
    let stage: Stage

    func makeCoordinator() -> Platform { Platform(stage: stage) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.userContentController.add(context.coordinator, name: "impact")
        config.userContentController.add(context.coordinator, name: "match")
        if Rewards.available {
            config.userContentController.addScriptMessageHandler(context.coordinator, contentWorld: .page, name: "reward")
        }
        config.userContentController.addScriptMessageHandler(context.coordinator, contentWorld: .page, name: "phone")
        config.userContentController.addScriptMessageHandler(context.coordinator, contentWorld: .page, name: "save")
        config.setURLSchemeHandler(GameFiles(), forURLScheme: GameFiles.scheme)
        config.websiteDataStore = .default()
        config.mediaTypesRequiringUserActionForPlayback = []
        config.userContentController.addUserScript(WKUserScript(
            source: Platform.script, injectionTime: .atDocumentStart, forMainFrameOnly: false
        ))

        let view = Screen(frame: .zero, configuration: config)
        view.uiDelegate = context.coordinator
        view.navigationDelegate = context.coordinator
        view.isOpaque = false
        view.backgroundColor = .clear
        view.scrollView.backgroundColor = .clear
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = false
        view.allowsLinkPreview = false
        #if DEBUG
        view.isInspectable = true
        #endif
        context.coordinator.open(view)
        return view
    }

    // A layout update on rotation must not restart the match.
    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

// SwiftUI reports no safe area to a view that ignores it, and the page would then
// draw under the cutout: env(safe-area-inset-…) is what this property says.
private final class Screen: WKWebView {
    private var told = UIEdgeInsets.zero

    override var safeAreaInsets: UIEdgeInsets { window?.safeAreaInsets ?? super.safeAreaInsets }

    override func layoutSubviews() {
        super.layoutSubviews()
        guard safeAreaInsets != told else { return }
        told = safeAreaInsets
        safeAreaInsetsDidChange()
    }
}

// Serves the folder Web from the app bundle. Pages opened as plain files may
// not read their neighbours, and the sounds are read one by one when needed.
@MainActor
private final class GameFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "onetouch"
    static let home = URL(string: "onetouch://game/index.html")!

    private let root = Bundle.main.bundleURL.appendingPathComponent("Web", isDirectory: true).standardizedFileURL
    private let types = [
        "html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "webp": "image/webp", "svg": "image/svg+xml", "woff2": "font/woff2", "txt": "text/plain",
        "mp3": "audio/mpeg", "pcm": "application/octet-stream"
    ]

    func webView(_ webView: WKWebView, start task: any WKURLSchemeTask) {
        guard let url = task.request.url,
              case let file = root.appendingPathComponent(url.path).standardizedFileURL,
              file.path.hasPrefix(root.path + "/"),
              let type = types[file.pathExtension],
              let data = try? Data(contentsOf: file, options: .mappedIfSafe),
              let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: [
                  "Content-Type": type, "Content-Length": String(data.count)
              ]) else {
            task.didFailWithError(URLError(.fileDoesNotExist))
            return
        }
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }

    // Every answer is complete before this method can be called.
    func webView(_ webView: WKWebView, stop task: any WKURLSchemeTask) {}
}

@MainActor
private final class Platform: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler,
                              WKScriptMessageHandlerWithReply {
    private let stage: Stage
    private let rewards = Rewards()
    private let cloud = Cloud()
    private let center = Center()
    private let nudges = Nudges()
    private let store = Store()
    private var lastImpact = ContinuousClock.now
    // Kept ready, so the phone answers together with the ball.
    private let rigid = UIImpactFeedbackGenerator(style: .rigid)
    private let light = UIImpactFeedbackGenerator(style: .light)
    private let soft = UIImpactFeedbackGenerator(style: .soft)

    init(stage: Stage) {
        self.stage = stage
        super.init()
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard isGame(message.webView?.url) else { return }
        switch message.name {
        case "match":
            stage.match = message.body as? Bool ?? false
            if stage.match { [rigid, light, soft].forEach { $0.prepare() } }
        case "impact":
            if let kind = message.body as? String { impact(kind) }
        default:
            break
        }
    }

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, isGame(message.webView?.url) else {
            return replyHandler(nil, "Nieznane polecenie")
        }
        let host = message.webView?.window?.rootViewController
        if message.name == "save", let input = message.body as? [String], input.count >= 2, input[0] != "read" {
            // The few seconds the phone needs to finish if the player leaves right now.
            let task = UIApplication.shared.beginBackgroundTask()
            let job = line(up: input)
            Task {
                // A write that worked has no value to give, so only the error counts here.
                let result = await job.result
                UIApplication.shared.endBackgroundTask(task)
                switch result {
                case .success: replyHandler(true, nil)
                case .failure: replyHandler(nil, "Zapis gry jest niedostępny")
                }
            }
        } else if message.name == "reward", let order = message.body as? String {
            rewards.handle(order, from: host) { replyHandler($0, nil) }
        } else if message.name == "phone", let order = message.body as? [String: Any], let page = message.webView {
            Task { replyHandler(await phone(order, page: page, host: host), nil) }
        } else {
            replyHandler(nil, "Nieznane polecenie")
        }
    }

    private func news(_ name: String, to page: WKWebView) -> @MainActor (String) -> Void {
        { [weak page] word in
            _ = page?.evaluateJavaScript("window.dispatchEvent(new CustomEvent('\(name)',{detail:'\(word)'}))")
        }
    }

    // iCloud, Game Center, reminders and purchases (phone57.mjs). The page asks and gets one
    // answer; news from the outside comes to it as an event of the window.
    private func phone(_ order: [String: Any], page: WKWebView, host: UIViewController?) async -> Any? {
        let text = { (key: String) in order[key] as? String ?? "" }
        switch text("do") {
        case "cloud.start":
            cloud.start(tell: news("ot-cloud", to: page))
            return cloud.heads
        case "cloud.heads": return cloud.heads
        case "cloud.read": return await cloud.read(text("key"))
        case "cloud.write":
            // A career is sent when the player leaves the game: ask for the few
            // seconds the phone needs to finish.
            let task = UIApplication.shared.beginBackgroundTask()
            defer { UIApplication.shared.endBackgroundTask(task) }
            return await cloud.write(text("key"), head: text("head"), text: text("text"))
        case "center.start":
            center.start(tell: news("ot-center", to: page))
            return center.state
        case "center.open":
            center.open(text("place"), from: host)
            return center.state
        case "center.report":
            return await center.report(
                achievements: order["achievements"] as? [String: Double] ?? [:],
                scores: order["scores"] as? [String: Int] ?? [:]
            )
        case "nudge.state": return await nudges.state()
        case "nudge.allow": return await nudges.allow()
        case "nudge.settings":
            nudges.openSettings()
            return nil
        case "nudge.clear":
            nudges.clear()
            return nil
        case "nudge.plan":
            await nudges.plan(order["list"] as? [[String: Any]] ?? [])
            return nil
        case "rate.ask":
            // The phone decides whether its window comes: at most three times in a year
            // and never in TestFlight. Nothing in the game depends on the answer.
            guard let scene = page.window?.windowScene else { return false }
            AppStore.requestReview(in: scene)
            return true
        case "link.open":
            guard let url = URL(string: text("url")), url.scheme == "https",
                  ["www.instagram.com", "www.facebook.com", "www.tiktok.com", "x.com", "apps.apple.com"].contains(url.host() ?? "")
            else { return false }
            return await UIApplication.shared.open(url)
        case "widget.show":
            let kept = CardBox.write(text("card"))
            WidgetCenter.shared.reloadAllTimelines()
            return kept
        case "store.start":
            store.start(tell: news("ot-store", to: page))
            return nil
        case "store.state": return await store.state()
        case "store.buy": return await store.buy(text("id"))
        case "store.restore": return await store.restore()
        case "store.done":
            // The career with the money was sent to the disk a moment ago. The pack is
            // finished only when that write has worked.
            if case .failure? = await last?.result { return false }
            await store.done(text("number"))
            return true
        default: return nil
        }
    }

    private func impact(_ kind: String) {
        let now = ContinuousClock.now
        guard !UIAccessibility.isReduceMotionEnabled,
              lastImpact.duration(to: now) > .milliseconds(90) else { return }
        let generator: UIImpactFeedbackGenerator
        switch kind {
        case "post", "bar": generator = rigid
        case "kick", "glove": generator = light
        case "net": generator = soft
        default: return
        }
        lastImpact = now
        generator.impactOccurred()
        generator.prepare()
    }

    func open(_ webView: WKWebView) {
        webView.load(URLRequest(url: GameFiles.home))
    }

    #if DEBUG
    // xcrun simctl launch --console … with SIMCTL_CHILD_GAME_CHECK="script" runs
    // the script in the page and prints what it returns.
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if let cards = ProcessInfo.processInfo.environment["GAME_WIDGET"] { portrait(cards) }
        guard let check = ProcessInfo.processInfo.environment["GAME_CHECK"] else { return }
        webView.callAsyncJavaScript(check, in: nil, in: .page) { result in
            switch result {
            case .success(let value): print("GAME_CHECK \(value)")
            case .failure(let error): print("GAME_CHECK failed: \(error)")
            }
        }
    }

    // GAME_WIDGET="[card, …]" (ios/cards.mjs) draws the widget in all its sizes with
    // cards of real careers into Documents/widget.png: nobody can put a widget on the
    // Home Screen of a simulator without a hand.
    private func portrait(_ text: String) {
        do {
            let cards = try JSONDecoder().decode([CareerCard?].self, from: Data(text.utf8))
            guard let url = Bundle.main.builtInPlugInsURL?.appendingPathComponent("SzatniaWidget.appex"),
                  let widget = Bundle(url: url), let font = widget.url(forResource: "OneTouchDisplay", withExtension: "ttf") else {
                return print("GAME_WIDGET failed: brak widżetu w grze")
            }
            Look.bundle = widget
            CTFontManagerRegisterFontsForURL(font as CFURL, .process, nil)
            let sheet = ImageRenderer(content: VStack(spacing: 12) {
                ForEach(cards.indices, id: \.self) { i in
                    HStack(spacing: 12) {
                        ForEach([158.0, 338.0], id: \.self) { width in
                            CardFace(card: cards[i], date: .now, wide: width > 200).padding(16).frame(width: width, height: 158)
                                .background(Backdrop()).clipShape(RoundedRectangle(cornerRadius: 22))
                        }
                        LockFace(card: cards[i]).frame(width: 172, height: 76).foregroundColor(.white)
                    }
                }
            }.padding(12).background(Color(white: 0.3)))
            sheet.scale = 2
            let file = URL.documentsDirectory.appendingPathComponent("widget.png")
            try sheet.uiImage?.pngData()?.write(to: file)
            print("GAME_WIDGET ok \(cards.count), pęk kluczy: \(CardBox.write("{}")), w pęku: \(CardBox.data()?.count ?? -1)")
        } catch { print("GAME_WIDGET failed: \(error)") }
    }
    #endif

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        stage.match = false
        open(webView)
    }

    private func isGame(_ url: URL?) -> Bool {
        url?.scheme == GameFiles.scheme && url?.host == GameFiles.home.host
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = navigationAction.request.url
        // Between matches the frame of the match is empty.
        let empty = navigationAction.targetFrame?.isMainFrame == false && url?.absoluteString == "about:blank"
        decisionHandler(isGame(url) || empty ? .allow : .cancel)
    }

    // The checkpoint API stays synchronous for the game. The embedded match reuses
    // the top frame's bridge and therefore the same on-disk namespace.
    //
    // window.prompt() waits for the phone, but WebKit stops the whole page for that
    // time, its sound included: a save at the moment of a goal silenced the net and
    // the stands. So only the first read of a key asks that way. What is known stays
    // here, and a write is posted while the match plays on. After a failed write the
    // next one waits for its answer again, so the game learns that nothing is saved.
    static let script = """
    (() => {
      if (window !== window.top) {
        window.szatniaStorage = window.top.szatniaStorage
        return
      }
      const request = window.prompt.bind(window)
      const transfer = (...parts) => {
        const response = request('szatnia.storage.v1', JSON.stringify(parts))
        if (response == null) throw new Error('Zapis gry jest niedostępny')
        return JSON.parse(response)
      }
      const known = new Map()
      let broken = false
      const send = (key, value, ...parts) => {
        if (broken) {
          transfer(...parts)
          broken = false
        }
        else window.webkit.messageHandlers.save.postMessage(parts).catch(() => {
          broken = true
          known.delete(key)
        })
        known.set(key, value)
      }
      window.szatniaStorage = Object.freeze({
        getItem(key) {
          key = String(key)
          if (!known.has(key)) known.set(key, transfer('read', key))
          return known.get(key)
        },
        setItem(key, value) {
          key = String(key)
          value = String(value)
          send(key, value, 'write', key, value)
        },
        // Waits for the disk and throws when the value is not there.
        sureItem(key, value) {
          key = String(key)
          value = String(value)
          transfer('write', key, value)
          known.set(key, value)
        },
        removeItem(key) {
          key = String(key)
          send(key, null, 'remove', key)
        }
      })
    })()
    """

    func webView(_ webView: WKWebView, runJavaScriptTextInputPanelWithPrompt prompt: String,
                 defaultText: String?, initiatedByFrame frame: WKFrameInfo,
                 completionHandler: @escaping (String?) -> Void) {
        guard prompt == "szatnia.storage.v1", frame.isMainFrame,
              isGame(webView.url),
              let payload = defaultText?.data(using: .utf8) else {
            completionHandler(nil)
            return
        }
        do {
            let input = try JSONDecoder().decode([String].self, from: payload)
            guard input.count >= 2 else { completionHandler(nil); return }
            let job = line(up: input)
            Task { @MainActor in
                do {
                    let response = try await job.value
                    let json = try JSONEncoder().encode(response)
                    completionHandler(String(decoding: json, as: UTF8.self))
                } catch { completionHandler(nil) }
            }
        } catch {
            // A failed read must never look like an empty slot.
            completionHandler(nil)
        }
    }

    // Reads and writes go one after another, in the order the game asked for them.
    private var last: Task<String?, any Error>?
    private func line(up input: [String]) -> Task<String?, any Error> {
        let before = last
        let job = Task.detached(priority: .userInitiated) {
            _ = await before?.result
            return try Platform.transfer(input)
        }
        last = job
        return job
    }

    private nonisolated static let storageLock = NSLock()
    // One file per key: a checkpoint of the match does not rewrite three careers.
    // The game keeps its own copy of every career under the key with ".bak".
    private nonisolated static func transfer(_ input: [String]) throws -> String? {
        storageLock.lock()
        defer { storageLock.unlock() }
        let key = input[1]
        guard key.range(of: "^[A-Za-z0-9][A-Za-z0-9._-]*$", options: .regularExpression) != nil else {
            throw CocoaError(.fileWriteInvalidFileName)
        }
        let directory = try FileManager.default.url(
            for: .applicationSupportDirectory, in: .userDomainMask,
            appropriateFor: nil, create: true
        ).appendingPathComponent("saves", isDirectory: true)
        let file = directory.appendingPathComponent(key)
        switch input[0] {
        case "read":
            do { return try String(contentsOf: file, encoding: .utf8) }
            catch let error as CocoaError where error.code == .fileReadNoSuchFile { return nil }
        case "write" where input.count == 3:
            try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
            try Data(input[2].utf8).write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
        case "remove":
            do { try FileManager.default.removeItem(at: file) }
            catch let error as CocoaError where error.code == .fileNoSuchFile {}
        default:
            throw CocoaError(.fileWriteInvalidFileName)
        }
        return nil
    }
}
