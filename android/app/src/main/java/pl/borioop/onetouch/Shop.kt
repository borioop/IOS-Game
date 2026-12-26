package pl.borioop.onetouch

import android.app.Activity
import com.android.billingclient.api.AcknowledgePurchaseParams
import com.android.billingclient.api.BillingClient
import com.android.billingclient.api.BillingClient.BillingResponseCode
import com.android.billingclient.api.BillingClient.ProductType
import com.android.billingclient.api.BillingClientStateListener
import com.android.billingclient.api.BillingFlowParams
import com.android.billingclient.api.BillingResult
import com.android.billingclient.api.ConsumeParams
import com.android.billingclient.api.PendingPurchasesParams
import com.android.billingclient.api.ProductDetails
import com.android.billingclient.api.Purchase
import com.android.billingclient.api.PurchasesUpdatedListener
import com.android.billingclient.api.QueryProductDetailsParams
import com.android.billingclient.api.QueryPurchasesParams
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONArray
import org.json.JSONObject
import java.security.MessageDigest

// Purchases for real money through Google Play. The game needs no server and never sees
// a card or an account.
//
// One Touch Pro is bought once and belongs to the Google account for good. A pack of
// money is used up only after the page says that the career with the money is saved.
// Until then Google hands it over again at every start, so it cannot get lost, and the
// page remembers its number, so it cannot count twice.
class Shop(private val host: Activity) : PurchasesUpdatedListener {
    private var goods = emptyMap<String, ProductDetails>()
    private var buying: CompletableDeferred<String>? = null
    private var tell: ((String) -> Unit)? = null

    private val client: BillingClient = BillingClient.newBuilder(host)
        .setListener(this)
        .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
        .enableAutoServiceReconnection()
        .build()

    fun start(tell: (String) -> Unit) {
        this.tell = tell
    }

    // A purchase approved later, paid for in a shop or made on another device.
    fun look() {
        tell?.invoke("news")
    }

    private suspend fun ready(): Boolean {
        if (client.isReady) return true
        val done = CompletableDeferred<Boolean>()
        client.startConnection(object : BillingClientStateListener {
            override fun onBillingSetupFinished(result: BillingResult) {
                done.complete(result.responseCode == BillingResponseCode.OK)
            }

            override fun onBillingServiceDisconnected() {
                done.complete(false)
            }
        })
        return withTimeoutOrNull(6000) { done.await() } ?: false
    }

    // What is on sale with prices in the money of the player's country, whether Pro is
    // owned, and the packs that wait for a career. Null: Google Play did not answer, so
    // the game keeps what it knew.
    suspend fun state(): JSONObject? {
        if (!ready()) return null
        if (goods.isEmpty()) goods = products()
        val mine = purchases() ?: return null
        val pro = mine.filter { ids[PRO] in it.products && it.purchaseState == Purchase.PurchaseState.PURCHASED }
        for (one in pro) if (!one.isAcknowledged) acknowledge(one)
        val packs = mine.filter { it !in pro && it.purchaseState == Purchase.PurchaseState.PURCHASED }
        return JSONObject()
            .put("goods", JSONArray(ids.mapNotNull { (id, name) ->
                goods[name]?.oneTimePurchaseOfferDetails?.let { JSONObject().put("id", id).put("price", it.formattedPrice) }
            }))
            .put("pro", pro.isNotEmpty())
            .put("waiting", JSONArray(packs.mapNotNull { one ->
                ids.entries.find { it.value in one.products }?.let { JSONObject().put("number", number(one)).put("id", it.key) }
            }))
    }

    // bought, closed (changed their mind), pending (paid later or a parent has to agree) or none
    suspend fun buy(id: String): String {
        val one = goods[ids[id]]
        if (buying != null || one == null || !ready()) return "none"
        val answer = CompletableDeferred<String>()
        buying = answer
        val what = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(one)
        one.oneTimePurchaseOfferDetails?.offerToken?.let { what.setOfferToken(it) }
        val opened = client.launchBillingFlow(host, BillingFlowParams.newBuilder().setProductDetailsParamsList(listOf(what.build())).build())
        if (opened.responseCode != BillingResponseCode.OK) onPurchasesUpdated(opened, null)
        return answer.await()
    }

    override fun onPurchasesUpdated(result: BillingResult, purchases: List<Purchase>?) {
        val word = when (result.responseCode) {
            BillingResponseCode.OK ->
                if (purchases.orEmpty().any { it.purchaseState == Purchase.PurchaseState.PENDING }) "pending" else "bought"
            // Bought before: the page finds it with the next look.
            BillingResponseCode.ITEM_ALREADY_OWNED -> "bought"
            BillingResponseCode.USER_CANCELED -> "closed"
            else -> "none"
        }
        val waits = buying
        buying = null
        host.runOnUiThread { if (waits != null) waits.complete(word) else if (word == "bought") look() }
    }

    // The money is in a saved career.
    suspend fun done(number: String): Boolean {
        val one = purchases()?.find { number(it) == number } ?: return false
        return soon<Boolean> { go ->
            client.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(one.purchaseToken).build()) { result, _ ->
                go.complete(result.responseCode == BillingResponseCode.OK)
            }
        } ?: false
    }

    // Google Play knows the account already, so a fresh question is all there is to do.
    suspend fun restore(): Boolean = ready() && purchases() != null

    private suspend fun products(): Map<String, ProductDetails> = soon<Map<String, ProductDetails>> { go ->
        val list = ids.values.map { QueryProductDetailsParams.Product.newBuilder().setProductId(it).setProductType(ProductType.INAPP).build() }
        client.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder().setProductList(list).build()) { _, found ->
            go.complete(found.productDetailsList.associateBy { it.productId })
        }
    } ?: emptyMap()

    private suspend fun purchases(): List<Purchase>? = soon<List<Purchase>?> { go ->
        client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(ProductType.INAPP).build()) { result, list ->
            go.complete(list.takeIf { result.responseCode == BillingResponseCode.OK })
        }
    }

    // Google gives the money back after three days when nobody confirms the purchase.
    private suspend fun acknowledge(one: Purchase) = soon<Unit> { go ->
        client.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(one.purchaseToken).build()) { go.complete(Unit) }
    }

    // On a phone without a working Google Play the library can keep a question for itself.
    // The page asks one thing at a time, so silence would stop every later purchase.
    private suspend fun <T> soon(ask: (CompletableDeferred<T>) -> Unit): T? {
        val answer = CompletableDeferred<T>()
        ask(answer)
        return withTimeoutOrNull(8000) { answer.await() }
    }

    // A short number that is the same at every start. The career remembers it.
    private fun number(one: Purchase) = MessageDigest.getInstance("SHA-256").digest(one.purchaseToken.toByteArray())
        .take(10).joinToString("") { "%02x".format(it) }

    companion object {
        const val PRO = "pl.borioop.Szatnia.pro"

        // The game knows the names from the App Store. Google Play wants small letters.
        val ids = linkedMapOf(
            PRO to "pro",
            "pl.borioop.Szatnia.pensje10" to "pensje30",
            "pl.borioop.Szatnia.pensje40" to "pensje120",
            "pl.borioop.Szatnia.pensje120" to "pensje360"
        )
    }
}
