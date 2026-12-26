import StoreKitTest
import XCTest
@testable import Szatnia

// Buys everything in the test shop of Xcode (Store.storekit): no account, no money.
@MainActor
final class StoreTests: XCTestCase {
    private var shop: SKTestSession!

    override func setUp() async throws {
        shop = try SKTestSession(configurationFileNamed: "Store")
        shop.resetToDefaultState()
        shop.disableDialogs = true
        shop.clearTransactions()
    }

    override func tearDown() async throws { shop.clearTransactions() }

    private func waiting(_ state: [String: Any]) -> [[String: String]] { state["waiting"] as? [[String: String]] ?? [] }

    func testEverythingIsOnSale() async {
        let goods = await Store().state()["goods"] as? [[String: String]] ?? []
        XCTAssertEqual(Set(goods.compactMap { $0["id"] }), Set([Store.pro] + Store.packs))
        XCTAssertTrue(goods.allSatisfy { $0["price"]?.isEmpty == false })
    }

    func testProStaysForGood() async {
        let store = Store()
        var state = await store.state()
        XCTAssertEqual(state["pro"] as? Bool, false)
        let word = await store.buy(Store.pro)
        XCTAssertEqual(word, "bought")
        state = await Store().state()
        XCTAssertEqual(state["pro"] as? Bool, true)
        XCTAssertTrue(waiting(state).isEmpty)
    }

    func testPackWaitsUntilTheCareerIsSaved() async throws {
        let store = Store()
        _ = await store.state()
        let word = await store.buy(Store.packs[0])
        XCTAssertEqual(word, "bought")
        // The game was closed before it saved: the pack is still there.
        let left = waiting(await Store().state())
        XCTAssertEqual(left.map { $0["id"] }, [Store.packs[0]])
        await store.done(try XCTUnwrap(left.first?["number"]))
        let after = waiting(await store.state())
        XCTAssertTrue(after.isEmpty)
    }

    func testRefundTakesProAway() async throws {
        let store = Store()
        _ = await store.state()
        _ = await store.buy(Store.pro)
        let one = try XCTUnwrap(shop.allTransactions().first)
        try shop.refundTransaction(identifier: one.identifier)
        var owned = true
        for _ in 0..<40 where owned {
            owned = await store.state()["pro"] as? Bool ?? true
            if owned { try await Task.sleep(nanoseconds: 100_000_000) }
        }
        XCTAssertFalse(owned)
    }
}

// The codes of the adverts and the question about data for Europe, asked of Google
// itself. Runs only in a build with the real codes (.github/workflows/store.yml).
@MainActor
final class AdvertTests: XCTestCase {
    func testGoogleKnowsTheAdvertsAndTheQuestion() async throws {
        let app = Bundle.main.object(forInfoDictionaryKey: "GADApplicationIdentifier") as? String ?? ""
        try XCTSkipIf(app.isEmpty || app.contains("3940256099942544"), "demo codes")
        let said = await Rewards().probe()
        for (what, answer) in said.sorted(by: { $0.key < $1.key }) { print("ADVERT \(what): \(answer)") }
        XCTAssertEqual(said, ["consent": "ok", "form": "ok", "reward": "ok", "break": "ok"])
    }
}
