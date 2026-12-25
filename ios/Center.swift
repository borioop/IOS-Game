import GameKit

// Game Center. The phone signs the player in without a word when an account is
// already there; the sign-in window opens only after a tap in Settings.
@MainActor
final class Center {
    private var login: UIViewController?
    private var started = false
    private var tell: (@MainActor (String) -> Void)?

    // off: no account or no Game Center, login: a window is waiting, on: signed in
    var state: String {
        GKLocalPlayer.local.isAuthenticated ? "on" : login == nil ? "off" : "login"
    }

    func start(tell: @escaping @MainActor (String) -> Void) {
        self.tell = tell
        guard !started else { return tell(state) }
        started = true
        GKLocalPlayer.local.authenticateHandler = { [weak self] window, _ in
            MainActor.assumeIsolated {
                guard let self else { return }
                self.login = window
                self.tell?(self.state)
            }
        }
    }

    func open(_ place: String, from host: UIViewController?) {
        if let login {
            host?.present(login, animated: true)
        } else if GKLocalPlayer.local.isAuthenticated {
            GKAccessPoint.shared.trigger(state: place == "scores" ? .leaderboards : .achievements) {}
        } else if let settings = URL(string: UIApplication.openSettingsURLString) {
            UIApplication.shared.open(settings)
        }
    }

    // Percentages of achievements and the best numbers of the career.
    func report(achievements: [String: Double], scores: [String: Int]) async -> Bool {
        guard GKLocalPlayer.local.isAuthenticated else { return false }
        do {
            if !achievements.isEmpty {
                try await GKAchievement.report(achievements.map { id, percent in
                    let one = GKAchievement(identifier: id)
                    one.percentComplete = percent
                    // The game shows its own medal at the same moment.
                    one.showsCompletionBanner = false
                    return one
                })
            }
            for (id, score) in scores {
                try await GKLeaderboard.submitScore(score, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [id])
            }
            return true
        } catch {
            return false
        }
    }
}
