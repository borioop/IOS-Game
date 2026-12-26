import StoreKit

// Purchases for real money. StoreKit checks the signature of every transaction on
// the phone, so the game needs no server and never sees a card or an account.
//
// One Touch Pro is bought once and belongs to the Apple account for good. A pack of
// money is finished only after the page says that the career with the money is
// saved. Until then Apple hands it over again at every start, so it cannot get lost,
// and the page remembers the number of the transaction, so it cannot count twice.
@MainActor
final class Store {
    static let pro = "pl.borioop.Szatnia.pro"
    static let packs = ["pl.borioop.Szatnia.pensje10", "pl.borioop.Szatnia.pensje40", "pl.borioop.Szatnia.pensje120"]

    private var goods: [Product] = []
    private var watch: Task<Void, Never>?
    private var wishes: Task<Void, Never>?
    private var buying = false

    // A purchase approved later by a parent, made on another device or taken back.
    func start(tell: @escaping @MainActor (String) -> Void) {
        guard watch == nil else { return }
        watch = Task {
            for await _ in StoreKit.Transaction.updates { tell("news") }
        }
        // A purchase that the player started on the page of the App Store. Without this
        // Apple does not show One Touch Pro in the shop at all.
        wishes = Task {
            for await wish in PurchaseIntent.intents where Self.known(wish.product.id) {
                if await buy(wish.product) == "bought" { tell("news") }
            }
        }
    }

    static func known(_ id: String) -> Bool { id == pro || packs.contains(id) }

    // What is on sale with prices in the money of the player's country, whether Pro
    // is owned, and the packs that wait for a career.
    func state() async -> [String: Any] {
        if goods.isEmpty, AppStore.canMakePayments {
            goods = (try? await Product.products(for: [Self.pro] + Self.packs)) ?? []
        }
        return [
            "goods": goods.map { ["id": $0.id, "price": $0.displayPrice] },
            "pro": await owned(),
            "waiting": await waiting().map { ["number": String($0.id), "id": $0.productID] }
        ]
    }

    // bought, closed (changed their mind), pending (a parent has to agree) or none
    func buy(_ id: String) async -> String {
        guard let product = goods.first(where: { $0.id == id }) else { return "none" }
        return await buy(product)
    }

    private func buy(_ product: Product) async -> String {
        guard !buying, AppStore.canMakePayments else { return "none" }
        buying = true
        defer { buying = false }
        guard let result = try? await product.purchase() else { return "none" }
        switch result {
        case .success(.verified(let one)):
            if one.productID == Self.pro { await one.finish() }
            return "bought"
        case .success(.unverified): return "none"
        case .userCancelled: return "closed"
        case .pending: return "pending"
        @unknown default: return "none"
        }
    }

    // The money is in a saved career.
    func done(_ number: String) async {
        for one in await waiting() where String(one.id) == number { await one.finish() }
    }

    // Asks for the Apple account, so it runs only after a tap.
    func restore() async -> Bool {
        do { try await AppStore.sync() } catch { return false }
        return true
    }

    private func owned() async -> Bool {
        for await result in StoreKit.Transaction.currentEntitlements {
            if case .verified(let one) = result, one.productID == Self.pro, one.revocationDate == nil { return true }
        }
        return false
    }

    private func waiting() async -> [StoreKit.Transaction] {
        var list: [StoreKit.Transaction] = []
        for await result in StoreKit.Transaction.unfinished {
            guard case .verified(let one) = result else { continue }
            if Self.packs.contains(one.productID), one.revocationDate == nil { list.append(one) }
            else { await one.finish() }
        }
        return list
    }
}
