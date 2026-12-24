import UIKit
#if canImport(GoogleMobileAds)
import GoogleMobileAds
import UserMessagingPlatform
#endif

// The only advert of the game: a rewarded one, and only after the player asks
// for it. Nothing is loaded and nobody is asked for consent before that tap.
//
// The page waits for one word:
//   earned  the advert was watched to the end, the network confirmed the reward
//   closed  the player left earlier or cancelled
//   none    no advert, no internet or no consent to load one
@MainActor
final class Rewards: NSObject {
    typealias Reply = (String) -> Void

    // Without the package the page gets no port and shows no offer.
    #if canImport(GoogleMobileAds)
    static let available = true
    #else
    static let available = false
    #endif

    private var reply: Reply?
    // Cancelling while an advert is still loading must stop it from appearing.
    private var ticket = 0

    #if canImport(GoogleMobileAds)
    // Google's demo advert until the account of the game exists (ios/APP_STORE.md).
    private let unit = Bundle.main.object(forInfoDictionaryKey: "RewardedAdUnit") as? String ?? ""
    private var started = false
    private var advert: RewardedAd?
    #endif

    func handle(_ order: String, from host: UIViewController?, reply: @escaping Reply) {
        switch order {
        case "watch":
            guard self.reply == nil else { return reply("closed") }
            self.reply = reply
            ticket += 1
            watch(from: host, ticket: ticket)
        case "cancel":
            finish("closed")
            reply("")
        case "options":
            options(reply)
        case "privacy":
            privacy(from: host)
            reply("")
        default:
            reply("none")
        }
    }

    // One answer for one question, whatever the network says later.
    private func finish(_ word: String) {
        ticket += 1
        reply?(word)
        reply = nil
    }

    #if canImport(GoogleMobileAds)
    private func watch(from host: UIViewController?, ticket: Int) {
        Task {
            guard let host, !unit.isEmpty, await consent(from: host) else {
                if ticket == self.ticket { finish("none") }
                return
            }
            guard ticket == self.ticket else { return }
            start()
            do {
                let advert = try await RewardedAd.load(with: unit, request: Request())
                guard ticket == self.ticket else { return }
                advert.fullScreenContentDelegate = self
                self.advert = advert
                advert.present(from: host) { [weak self] in self?.finish("earned") }
            } catch {
                if ticket == self.ticket { finish("none") }
            }
        }
    }

    // The question about data in the countries that need one (EEA, UK, some US states).
    private func consent(from host: UIViewController) async -> Bool {
        do {
            try await ConsentInformation.shared.requestConsentInfoUpdate(with: RequestParameters())
            try await ConsentForm.loadAndPresentIfRequired(from: host)
        } catch {
            // Without an answer from the server the last known decision counts.
        }
        return ConsentInformation.shared.canRequestAds
    }

    // No profile of the player: general adverts for every age, no tracking.
    private func start() {
        guard !started else { return }
        started = true
        UserDefaults.standard.set(true, forKey: "adverts.used")
        let settings = MobileAds.shared.requestConfiguration
        settings.maxAdContentRating = .general
        settings.publisherPrivacyPersonalizationState = .disabled
        MobileAds.shared.start()
    }

    // Settings must offer a way to change the answer where the law asks for it.
    // A player who has never watched an advert has not been asked anything yet.
    private func options(_ reply: @escaping Reply) {
        guard UserDefaults.standard.bool(forKey: "adverts.used") else { return reply("") }
        Task {
            let info = ConsentInformation.shared
            try? await info.requestConsentInfoUpdate(with: RequestParameters())
            reply(info.privacyOptionsRequirementStatus == .required ? "required" : "")
        }
    }

    private func privacy(from host: UIViewController?) {
        guard let host else { return }
        Task { try? await ConsentForm.presentPrivacyOptionsForm(from: host) }
    }
    #else
    private func watch(from host: UIViewController?, ticket: Int) { finish("none") }
    private func options(_ reply: @escaping Reply) { reply("") }
    private func privacy(from host: UIViewController?) {}
    #endif
}

#if canImport(GoogleMobileAds)
extension Rewards: FullScreenContentDelegate {
    func adDidDismissFullScreenContent(_ ad: any FullScreenPresentingAd) {
        advert = nil
        // Silent after "earned": the answer has been given already.
        finish("closed")
    }

    func ad(_ ad: any FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: any Error) {
        advert = nil
        finish("none")
    }
}
#endif
