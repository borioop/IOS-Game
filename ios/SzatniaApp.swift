import SwiftUI
import WebKit
import UIKit

@main
struct SzatniaApp: App {
    var body: some Scene {
        WindowGroup {
            ZStack {
                Color(red: 0.035, green: 0.09, blue: 0.13).ignoresSafeArea()
                GameView()
            }
            .preferredColorScheme(.dark)
        }
    }
}

@MainActor
private struct GameView: UIViewRepresentable {
    func makeCoordinator() -> Platform { Platform() }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.userContentController.add(context.coordinator, name: "impact")
        config.websiteDataStore = .default()
        config.mediaTypesRequiringUserActionForPlayback = []
        config.userContentController.addUserScript(WKUserScript(
            source: Platform.script, injectionTime: .atDocumentStart, forMainFrameOnly: false
        ))

        let view = WKWebView(frame: .zero, configuration: config)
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

@MainActor
private final class Platform: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
    private var lastImpact: TimeInterval = 0

    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard message.name == "impact", isEntry(message.webView?.url),
              let kind = message.body as? String,
              !UIAccessibility.isReduceMotionEnabled else { return }
        let now = ProcessInfo.processInfo.systemUptime
        guard now - lastImpact > 0.09 else { return }
        let style: UIImpactFeedbackGenerator.FeedbackStyle
        switch kind {
        case "post", "bar": style = .rigid
        case "kick", "glove": style = .light
        case "net": style = .soft
        default: return
        }
        lastImpact = now
        UIImpactFeedbackGenerator(style: style).impactOccurred()
    }

    let entry = Bundle.main.url(forResource: "career", withExtension: "html")

    func open(_ webView: WKWebView) {
        guard let entry else {
            webView.loadHTMLString("<h2>Brak career.html w pakiecie aplikacji.</h2>", baseURL: nil)
            return
        }
        webView.loadFileURL(entry, allowingReadAccessTo: entry)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        open(webView)
    }

    private func isEntry(_ url: URL?) -> Bool {
        guard let entry, let url, url.isFileURL else { return false }
        return url.resolvingSymlinksInPath().path == entry.resolvingSymlinksInPath().path
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        let url = navigationAction.request.url
        let child = navigationAction.targetFrame?.isMainFrame == false
        let embedded = ["about:srcdoc", "about:blank"].contains(url?.absoluteString ?? "")
        decisionHandler(isEntry(url) || (embedded && (child || entry == nil)) ? .allow : .cancel)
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
              isEntry(webView.url),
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
    private nonisolated static func transfer(_ input: [String]) throws -> String? {
        storageLock.lock()
        defer { storageLock.unlock() }
        let directory = try FileManager.default.url(
            for: .applicationSupportDirectory, in: .userDomainMask,
            appropriateFor: nil, create: true
        )
        let file = directory.appendingPathComponent("szatnia-v1.json")
        let backup = directory.appendingPathComponent("szatnia-backup.json")
        var values: [String: String]
        do {
            values = try JSONDecoder().decode([String: String].self, from: Data(contentsOf: file))
        } catch let error as CocoaError where error.code == .fileReadNoSuchFile {
            values = FileManager.default.fileExists(atPath: backup.path)
                ? try JSONDecoder().decode([String: String].self, from: Data(contentsOf: backup)) : [:]
        } catch is DecodingError {
            values = try JSONDecoder().decode([String: String].self, from: Data(contentsOf: backup))
            try JSONEncoder().encode(values).write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
        }
        let key = input[1]
        switch input[0] {
        case "read":
            return values[key]
        case "write" where input.count == 3:
            values[key] = input[2]
        case "remove":
            values.removeValue(forKey: key)
        default:
            throw CocoaError(.fileWriteInvalidFileName)
        }
        let options: Data.WritingOptions = [.atomic, .completeFileProtectionUntilFirstUserAuthentication]
        if FileManager.default.fileExists(atPath: file.path) {
            try Data(contentsOf: file).write(to: backup, options: options)
        }
        try JSONEncoder().encode(values).write(to: file, options: options)
        return nil
    }
}
