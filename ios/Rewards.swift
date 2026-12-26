import UIKit
#if canImport(GoogleMobileAds)
import GoogleMobileAds
import UserMessagingPlatform
#endif

// Two adverts. The rewarded one appears only after the player asks for it. Since v67 a
// short one stands between two matches, once in five from the second season; the page
// keeps the count (ads46.mjs) and One Touch Pro takes it away.
//
// The page waits for one word:
//   ready   the short advert is loaded
//   ask     this country wants a question about data first
//   earned  the advert was watched to the end, the network confirmed the reward
//   closed  the player left earlier or cancelled; the short advert has been shown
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
    // The short advert is loaded while the player reads the report of a match, so the
    // way on never waits for the network. A loaded one is good for an hour.
    private let pause = Bundle.main.object(forInfoDictionaryKey: "BreakAdUnit") as? String ?? ""
    private var short: InterstitialAd?
    private var shown: InterstitialAd?
    private var loaded = Date.distantPast
    private var loading = false
    private var asking = false
    #endif

    func handle(_ order: String, from host: UIViewController?, reply: @escaping Reply) {
        switch order {
        case "watch":
            guard self.reply == nil else { return reply("closed") }
            self.reply = reply
            ticket += 1
            watch(from: host, ticket: ticket)
        case "prepare":
            prepare(reply)
        case "rest":
            guard self.reply == nil else { return reply("none") }
            self.reply = reply
            ticket += 1
            rest(from: host)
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

    private func prepare(_ reply: @escaping Reply) {
        if short != nil, -loaded.timeIntervalSinceNow < 3000 { return reply("ready") }
        guard !pause.isEmpty, !loading else { return reply("none") }
        loading = true
        short = nil
        Task {
            defer { loading = false }
            let info = ConsentInformation.shared
            try? await info.requestConsentInfoUpdate(with: RequestParameters())
            asking = !info.canRequestAds && info.consentStatus == .required
            guard info.canRequestAds else { return reply(asking ? "ask" : "none") }
            start()
            short = try? await InterstitialAd.load(with: pause, request: Request())
            loaded = Date()
            reply(short == nil ? "none" : "ready")
        }
    }

    private func rest(from host: UIViewController?) {
        guard let host else { return finish("none") }
        if let advert = short {
            short = nil
            shown = advert
            advert.fullScreenContentDelegate = self
            return advert.present(from: host)
        }
        guard asking else { return finish("none") }
        // The question alone. The advert comes after another match.
        asking = false
        UserDefaults.standard.set(true, forKey: "adverts.used")
        Task {
            _ = await consent(from: host)
            finish("none")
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
        // No identifier of the player for the publisher either (the App Privacy answers rest on it).
        settings.setPublisherFirstPartyIDEnabled(false)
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

    #if DEBUG
    // For the check on a simulator (StoreTests.swift): what does Google answer to the
    // codes of this build? A simulator is always a test device, so nothing is earned.
    func probe() async -> [String: String] {
        var said: [String: String] = [:]
        let info = ConsentInformation.shared
        // A player in Europe must get the question about data.
        info.reset()
        let europe = RequestParameters(), pretend = DebugSettings()
        pretend.geography = .EEA
        europe.debugSettings = pretend
        do {
            try await info.requestConsentInfoUpdate(with: europe)
            said["consent"] = info.consentStatus == .required ? "ok" : "status \(info.consentStatus.rawValue)"
            said["form"] = info.formStatus == .available ? "ok" : "form \(info.formStatus.rawValue)"
        } catch { said["consent"] = "\(error)" }
        info.reset()
        start()
        do { _ = try await RewardedAd.load(with: unit, request: Request()); said["reward"] = "ok" } catch { said["reward"] = "\(error)" }
        do { _ = try await InterstitialAd.load(with: pause, request: Request()); said["break"] = "ok" } catch { said["break"] = "\(error)" }
        return said
    }
    #endif
    #else
    private func watch(from host: UIViewController?, ticket: Int) { finish("none") }
    private func prepare(_ reply: @escaping Reply) { reply("none") }
    private func rest(from host: UIViewController?) { finish("none") }
    private func options(_ reply: @escaping Reply) { reply("") }
    private func privacy(from host: UIViewController?) {}
    #endif
}

#if canImport(GoogleMobileAds)
extension Rewards: FullScreenContentDelegate {
    func adDidDismissFullScreenContent(_ ad: any FullScreenPresentingAd) {
        advert = nil
        shown = nil
        // Silent after "earned": the answer has been given already.
        finish("closed")
    }

    func ad(_ ad: any FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: any Error) {
        advert = nil
        shown = nil
        finish("none")
    }
}
#endif
