import SwiftUI
import WebKit
import UIKit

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
        "html": "text/html; charset=utf-8", "webp": "image/webp", "svg": "image/svg+xml", "woff2": "font/woff2", "txt": "text/plain",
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
        if message.name == "reward", let order = message.body as? String {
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

    // iCloud, Game Center and reminders (phone57.mjs). The page asks and gets one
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
        guard let check = ProcessInfo.processInfo.environment["GAME_CHECK"] else { return }
        webView.callAsyncJavaScript(check, in: nil, in: .page) { result in
            switch result {
            case .success(let value): print("GAME_CHECK \(value)")
            case .failure(let error): print("GAME_CHECK failed: \(error)")
            }
        }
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

    // Keep the checkpoint API synchronous. The embedded match reuses the
    // top frame's bridge and therefore the same on-disk namespace.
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
      window.szatniaStorage = Object.freeze({
        getItem(key) { return transfer('read', String(key)) },
        setItem(key, value) { transfer('write', String(key), String(value)) },
        removeItem(key) { transfer('remove', String(key)) }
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
            Task { @MainActor in
                do {
                    let response = try await Task.detached(priority: .userInitiated) {
                        try Platform.transfer(input)
                    }.value
                    let json = try JSONEncoder().encode(response)
                    completionHandler(String(decoding: json, as: UTF8.self))
                } catch { completionHandler(nil) }
            }
        } catch {
            // A failed read must never look like an empty slot.
            completionHandler(nil)
        }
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
