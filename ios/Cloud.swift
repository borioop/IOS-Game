import UIKit

// The careers in the player's own iCloud. The page decides what is newer and what
// may be replaced (cloud57.mjs); this side only keeps one compressed copy per key.
//
// An entry is a dictionary, so its head and its body always travel together:
//   head  a short JSON for the screen that compares two careers
//   body  the career, compressed: 1 MB of text is about 200 KB
@MainActor
final class Cloud {
    // Apple gives a game 1 MB for everything and refuses a write that goes over it.
    private static let limit = 960_000

    private let store = NSUbiquitousKeyValueStore.default
    private var observer: (any NSObjectProtocol)?
    private var works = false

    // `tell` hears about copies that came from another device.
    func start(tell: @escaping @MainActor (String) -> Void) {
        guard observer == nil else { return }
        observer = NotificationCenter.default.addObserver(
            forName: NSUbiquitousKeyValueStore.didChangeExternallyNotification, object: store, queue: .main
        ) { note in
            let reason = note.userInfo?[NSUbiquitousKeyValueStoreChangeReasonKey] as? Int
            MainActor.assumeIsolated { tell(reason == NSUbiquitousKeyValueStoreQuotaViolationChange ? "full" : "new") }
        }
        // False without the right to use iCloud, for example in an unsigned build.
        works = store.synchronize()
    }

    var heads: [String: Any] {
        var heads: [String: String] = [:]
        for (key, value) in store.dictionaryRepresentation {
            if let head = (value as? [String: Any])?["head"] as? String { heads[key] = head }
        }
        // The id stays in the notes of this phone: one set up from the backup of another gets its own.
        return ["works": works, "device": UIDevice.current.model, "heads": heads,
                "id": UIDevice.current.identifierForVendor?.uuidString ?? ""]
    }

    func read(_ key: String) async -> String? {
        guard let body = store.dictionary(forKey: key)?["body"] as? Data else { return nil }
        return await Task.detached(priority: .userInitiated) {
            guard let text = try? (body as NSData).decompressed(using: .lzma) else { return nil }
            return String(data: text as Data, encoding: .utf8)
        }.value
    }

    // An empty text is a note that the career has ended: only the head stays.
    func write(_ key: String, head: String, text: String) async -> String {
        let body = await Task.detached(priority: .utility) {
            text.isEmpty ? Data() : try? (Data(text.utf8) as NSData).compressed(using: .lzma) as Data
        }.value
        guard let body else { return "failed" }
        let others = store.dictionaryRepresentation.filter { $0.key != key }.values.reduce(0) { $0 + Cloud.size($1) }
        guard others + body.count + head.utf8.count < Cloud.limit else { return "full" }
        store.set(["head": head, "body": body], forKey: key)
        store.synchronize()
        return "ok"
    }

    private static func size(_ value: Any) -> Int {
        guard let entry = value as? [String: Any] else { return 64 }
        return ((entry["body"] as? Data)?.count ?? 0) + ((entry["head"] as? String)?.utf8.count ?? 0) + 64
    }
}
