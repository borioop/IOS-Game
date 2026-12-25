import UserNotifications
import UIKit

// Reminders about the career, only after the player asks for them. They are kept
// by the phone itself: no server and no address of the device leaves it. The page
// writes at most three (nudge57.mjs) and every start of the game removes them all.
@MainActor
final class Nudges {
    private let center = UNUserNotificationCenter.current()

    // ask: nobody has asked yet, on, off: refused in the settings of the phone
    func state() async -> String {
        switch await center.notificationSettings().authorizationStatus {
        case .notDetermined: return "ask"
        case .denied: return "off"
        default: return "on"
        }
    }

    func allow() async -> String {
        _ = try? await center.requestAuthorization(options: [.alert, .sound])
        return await state()
    }

    func openSettings() {
        guard let url = URL(string: UIApplication.openNotificationSettingsURLString) else { return }
        UIApplication.shared.open(url)
    }

    func clear() {
        center.removeAllPendingNotificationRequests()
        center.removeAllDeliveredNotifications()
    }

    // Each one: title, body and the number of seconds from now.
    func plan(_ list: [[String: Any]]) async {
        center.removeAllPendingNotificationRequests()
        guard await state() == "on" else { return }
        for (i, one) in list.prefix(3).enumerated() {
            guard let title = one["title"] as? String, let body = one["body"] as? String,
                  let after = one["after"] as? Double, after > 60 else { continue }
            let content = UNMutableNotificationContent()
            content.title = title
            content.body = body
            content.sound = .default
            content.threadIdentifier = "career"
            try? await center.add(UNNotificationRequest(
                identifier: "career.\(i)", content: content,
                trigger: UNTimeIntervalNotificationTrigger(timeInterval: after, repeats: false)
            ))
        }
    }
}
