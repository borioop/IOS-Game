package pl.borioop.onetouch

import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import android.provider.Settings
import android.util.Log
import android.webkit.JavascriptInterface
import android.webkit.WebView
import com.google.android.play.core.review.ReviewManagerFactory
import java.io.File
import java.util.UUID
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.util.concurrent.ExecutionException

// The phone as the page sees it (assets/bridge.js). The same questions and the same
// answers as on the iPhone, so the game has one code for both.
class Bridge(
    private val host: MainActivity,
    private val scope: CoroutineScope,
    private val saves: Saves
) {
    private val touch = Touch(host)
    private val rewards = Rewards(host, scope)
    private val play = Play(host)
    private val shop = Shop(host)
    val nudges = Nudges(host)

    // The page of the moment. After a crash of WebView there is a new one, and nobody
    // waits any longer for the answers to the old one.
    var page: WebView? = null

    // --- Called by the page, on a thread of WebView.

    @JavascriptInterface
    fun start(): String = JSONObject()
        .put("haptics", touch.works)
        .put("large", host.resources.configuration.fontScale >= 1.29f)
        .put("edges", JSONArray(host.edges.toList()))
        .toString()

    // The first read of a key, and a write after one that failed.
    @JavascriptInterface
    fun save(parts: String): String = try {
        JSONObject().put("value", saves.does(list(parts)).get() ?: JSONObject.NULL).toString()
    } catch (e: ExecutionException) {
        JSONObject().put("error", true).toString()
    }

    @JavascriptInterface
    fun drawn() {
        scope.launch { host.drawn() }
    }

    @JavascriptInterface
    fun impact(kind: String) = touch.impact(kind)

    @JavascriptInterface
    fun match(on: Boolean) {
        scope.launch { host.match = on }
    }

    @JavascriptInterface
    fun ask(id: Int, port: String, body: String) {
        val from = page
        if (port == "save") {
            // It takes its place in the line here and now, in the order of the game.
            val job = saves.does(list(body))
            scope.launch {
                val kept = withContext(Dispatchers.IO) { runCatching { job.get() }.isSuccess }
                answer(from, id, kept, if (kept) true else "save")
            }
            return
        }
        scope.launch {
            val reply = runCatching {
                if (port == "reward") rewards.handle(JSONArray("[$body]").getString(0)) else phone(JSONObject(body))
            }
            reply.exceptionOrNull()?.let { Log.w("OneTouch", "$port $body", it) }
            answer(from, id, reply.isSuccess, reply.getOrNull())
        }
    }

    @JavascriptInterface
    fun log(text: String) {
        if (BuildConfig.DEBUG) text.chunked(3000).forEach { Log.i("OneTouch", it) }
    }

    // --- The answers.

    private fun answer(to: WebView?, id: Int, ok: Boolean, value: Any?) {
        if (to == null || to !== page) return
        to.evaluateJavascript("window.otReply71?.($id,$ok,${json(value)})", null)
    }

    private fun news(name: String): (String) -> Unit = { word ->
        page?.evaluateJavascript("window.dispatchEvent(new CustomEvent('$name',{detail:'$word'}))", null)
    }

    private suspend fun phone(order: JSONObject): Any? = when (order.optString("do")) {
        "cloud.start", "cloud.heads" -> play.heads(name()).put("id", mark())
        "cloud.read" -> play.read(order.getString("key"))
        "cloud.write" -> play.write(order.getString("key"), order.getString("head"), order.getString("text"), order.optLong("over"))
        "center.start" -> play.start(news("ot-center"), news("ot-cloud"))
        "center.open" -> play.open(order.optString("place"))
        "center.report" -> play.report(order.optJSONObject("achievements"), order.optJSONObject("scores"))
        "nudge.state" -> nudges.state()
        "nudge.allow" -> nudges.allow()
        "nudge.settings" -> nudges.openSettings()
        "nudge.clear" -> nudges.clear()
        "nudge.plan" -> nudges.plan(order.optJSONArray("list") ?: JSONArray())
        "rate.ask" -> rate()
        "link.open" -> open(order.optString("url"))
        "widget.show" -> CareerWidget.show(host, order.optString("card"))
        "store.start" -> shop.start(news("ot-store"))
        "store.state" -> shop.state()
        "store.buy" -> shop.buy(order.optString("id"))
        "store.restore" -> shop.restore()
        // The pack is finished only when the career with the money is on the disk.
        "store.done" -> withContext(Dispatchers.IO) { saves.settled() } && shop.done(order.optString("number"))
        else -> null
    }.let { if (it == Unit) null else it }

    // Google decides whether its window comes and never says so. Nothing in the game
    // depends on it.
    private suspend fun rate(): Boolean = runCatching {
        val window = ReviewManagerFactory.create(host)
        window.launchReviewFlow(host, window.requestReviewFlow().await()).await()
    }.isSuccess

    private fun open(text: String): Boolean {
        val link = Uri.parse(text)
        if (link.scheme != "https" || link.host !in places) return false
        // The page of the game opens in the store itself, not in a browser.
        val shelf = if (link.host == "play.google.com")
            Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + link.getQueryParameter("id"))).setPackage("com.android.vending") else null
        for (one in listOfNotNull(shelf, Intent(Intent.ACTION_VIEW, link))) try {
            host.startActivity(one)
            return true
        } catch (_: ActivityNotFoundException) {
        }
        return false
    }

    // Tells the player which phone a copy of the career comes from.
    // A random name of this installation. It stays on the phone and no backup takes it, so a
    // phone set up from the backup of another one gets its own.
    private suspend fun mark() = withContext(Dispatchers.IO) {
        runCatching {
            val file = File(host.noBackupFilesDir, "mark")
            if (!file.exists()) file.writeText(UUID.randomUUID().toString())
            file.readText()
        }.getOrDefault("")
    }

    private fun name() = Settings.Global.getString(host.contentResolver, "device_name")?.takeIf { it.isNotBlank() } ?: "Android"

    fun back() {
        // Something may have been paid for or approved outside the game.
        shop.look()
    }

    companion object {
        val places = setOf("www.instagram.com", "www.facebook.com", "www.tiktok.com", "x.com", "play.google.com")

        private fun list(text: String) = JSONArray(text).let { all -> List(all.length()) { all.getString(it) } }

        // A value of JSON that may stand inside a script.
        fun json(value: Any?): String {
            val text = when (value) {
                null -> "null"
                is JSONObject, is JSONArray, is Boolean, is Number -> value.toString()
                else -> JSONObject.quote(value.toString())
            }
            return text.replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
        }
    }
}
