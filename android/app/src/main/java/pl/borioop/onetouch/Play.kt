package pl.borioop.onetouch

import android.app.Activity
import com.google.android.gms.common.ConnectionResult
import com.google.android.gms.common.GoogleApiAvailability
import com.google.android.gms.games.PlayGames
import com.google.android.gms.games.SnapshotsClient
import com.google.android.gms.games.snapshot.SnapshotMetadataChange
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.nio.ByteBuffer
import java.util.zip.GZIPInputStream
import java.util.zip.GZIPOutputStream
import kotlin.math.roundToInt

// Google Play Games in the place of Game Center and iCloud: achievements, leaderboards
// and a copy of the careers in the player's own account. Google signs the player in
// without a word when an account is already there; the window opens only after a tap in
// Settings. What is newer and what may be replaced is decided by the page (cloud57.mjs).
class Play(private val host: Activity) {
    private val exists = BuildConfig.GAMES.isNotEmpty() &&
        GoogleApiAvailability.getInstance().isGooglePlayServicesAvailable(host) == ConnectionResult.SUCCESS
    private var signed = false
    private var center: ((String) -> Unit)? = null
    private var cloud: ((String) -> Unit)? = null

    // The names of Google for our achievements and leaderboards (android/games.mjs).
    private val names by lazy { JSONObject(host.assets.open("games.json").bufferedReader().use { it.readText() }) }

    // off: no such service here, login: nobody is signed in, on: signed in
    private val state get() = if (!exists) "off" else if (signed) "on" else "login"

    suspend fun start(center: (String) -> Unit, cloud: (String) -> Unit): String {
        this.center = center
        this.cloud = cloud
        look()
        return state
    }

    // Google signs the player in on its own and tries again when it did not work.
    private suspend fun look() {
        if (exists && !signed && ask { PlayGames.getGamesSignInClient(host).isAuthenticated.await().isAuthenticated } == true) signed = true
    }

    suspend fun open(place: String): String {
        if (!exists) return state
        if (!signed) {
            signed = runCatching { PlayGames.getGamesSignInClient(host).signIn().await().isAuthenticated }.getOrDefault(false)
            center?.invoke(state)
            if (signed) cloud?.invoke("new")
            return state
        }
        runCatching {
            val window = if (place == "scores") PlayGames.getLeaderboardsClient(host).allLeaderboardsIntent.await()
            else PlayGames.getAchievementsClient(host).achievementsIntent.await()
            // Google wants to know which game asks, so the window is opened for an answer.
            @Suppress("DEPRECATION") host.startActivityForResult(window, 57)
        }
        return state
    }

    // Every achievement has a hundred steps, so a step is one per cent. Google keeps the
    // best number and sends it later when there is no internet now.
    fun report(achievements: JSONObject?, scores: JSONObject?): Boolean {
        if (!signed) return false
        val medals = names.optJSONObject("achievements")
        achievements?.keys()?.forEach { id ->
            val steps = achievements.optDouble(id, 0.0).roundToInt().coerceAtMost(100)
            val name = medals?.optString(id).orEmpty()
            if (steps > 0 && name.isNotEmpty()) PlayGames.getAchievementsClient(host).setSteps(name, steps)
        }
        val tables = names.optJSONObject("scores")
        scores?.keys()?.forEach { id ->
            val name = tables?.optString(id).orEmpty()
            if (name.isNotEmpty()) PlayGames.getLeaderboardsClient(host).submitScore(name, scores.optLong(id))
        }
        return true
    }

    // --- The careers. One saved game of Google for one key: the head, a short JSON for
    // the screen that compares two careers, and the career itself, compressed.

    private var kept = mapOf<String, Pair<String, ByteArray>>()

    // One at a time: a list is never older than a write that already has its answer.
    private val turn = Mutex()

    suspend fun heads(device: String): JSONObject {
        if (!exists) return JSONObject().put("none", true)
        // The page asks on every return to the game, so a later sign-in is found here.
        if (!signed) {
            look()
            if (signed) center?.invoke(state)
        }
        val found = if (signed) turn.withLock { load()?.also { kept = it } } else null
        val who = if (found != null) ask { PlayGames.getPlayersClient(host).currentPlayerId.await() } else null
        return JSONObject().put("works", found != null).put("device", device).putOpt("who", who)
            .put("heads", JSONObject().apply { found?.forEach { (key, one) -> put(key, one.first) } })
    }

    suspend fun read(key: String): String? {
        val body = kept[key]?.second?.takeIf { it.isNotEmpty() } ?: return null
        return withContext(Dispatchers.Default) {
            runCatching { GZIPInputStream(body.inputStream()).use { it.readBytes().toString(Charsets.UTF_8) } }.getOrNull()
        }
    }

    // An empty text is a note that the career has ended: only the head stays. `over` is the
    // time of the copy the page wants to replace, 0 when it knows of none.
    suspend fun write(key: String, head: String, text: String, over: Long): String {
        if (!signed) return "failed"
        val body = withContext(Dispatchers.Default) {
            if (text.isEmpty()) ByteArray(0)
            else ByteArrayOutputStream().also { out -> GZIPOutputStream(out).use { it.write(text.toByteArray()) } }.toByteArray()
        }
        val top = head.toByteArray()
        if (body.size + top.size > LIMIT) return "full"
        return turn.withLock {
            val word = ask {
                val client = PlayGames.getSnapshotsClient(host)
                val one = client.open(key, true, SnapshotsClient.RESOLUTION_POLICY_MOST_RECENTLY_MODIFIED).await().data ?: return@ask "failed"
                // Another device was faster. The page looks again and asks the player.
                if (time(split(one.snapshotContents.readFully())?.first) != over) {
                    client.discardAndClose(one).await()
                    return@ask "other"
                }
                one.snapshotContents.writeBytes(ByteBuffer.allocate(4 + top.size + body.size).putInt(top.size).put(top).put(body).array())
                client.commitAndClose(one, SnapshotMetadataChange.Builder().setDescription(title(head)).build()).await()
                "ok"
            }
            if (word == "ok") kept = kept + (key to (head to body))
            word ?: "failed"
        }
    }

    private suspend fun load(): Map<String, Pair<String, ByteArray>>? = ask {
        val client = PlayGames.getSnapshotsClient(host)
        val list = client.load(true).await().get() ?: return@ask null
        val there = try { list.map { it.uniqueName } } finally { list.release() }
        there.filter { name.matches(it) }.mapNotNull { key ->
            val one = client.open(key, false, SnapshotsClient.RESOLUTION_POLICY_MOST_RECENTLY_MODIFIED).await().data
            val all = one?.snapshotContents?.readFully()
            if (one != null) client.discardAndClose(one)
            split(all)?.let { key to it }
        }.toMap()
    }

    // The head and the career of one saved game, null when it is new or broken.
    private fun split(all: ByteArray?): Pair<String, ByteArray>? {
        if (all == null || all.size < 4) return null
        val size = ByteBuffer.wrap(all).int
        if (size !in 0..all.size - 4) return null
        return String(all, 4, size, Charsets.UTF_8) to all.copyOfRange(4 + size, all.size)
    }

    private fun time(head: String?) = head?.let { runCatching { JSONObject(it).optLong("at") }.getOrNull() } ?: 0L

    // What Google shows next to the saved game.
    private fun title(head: String) = runCatching {
        val h = JSONObject(head)
        listOf(h.optString("name"), h.optString("club")).filter { it.isNotEmpty() }.joinToString(" · ")
    }.getOrDefault("").ifEmpty { "One-Touch" }

    // Without the internet or an answer the game goes on.
    private suspend fun <T> ask(work: suspend () -> T): T? = runCatching { withTimeoutOrNull(20_000) { work() } }.getOrNull()

    private companion object {
        // Google takes 3 MB for one saved game. A career has about 200 KB.
        const val LIMIT = 2_900_000
        val name = Regex("career\\.[123]|gallery")
    }
}
