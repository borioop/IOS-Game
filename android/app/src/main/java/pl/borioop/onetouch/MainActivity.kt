package pl.borioop.onetouch

import android.annotation.SuppressLint
import android.app.AlertDialog
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.ActivityInfo
import android.content.res.Configuration
import android.graphics.Color
import android.graphics.Rect
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.util.Log
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.WindowManager
import android.webkit.RenderProcessGoneDetail
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.addCallback
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.lifecycleScope
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.io.ByteArrayInputStream
import java.io.File
import java.io.IOException

// The window of the game: one page of WebView from edge to edge. Everything the page
// asks the phone for goes through Bridge.kt.
class MainActivity : ComponentActivity() {
    private lateinit var room: FrameLayout
    private lateinit var logo: ImageView
    private lateinit var bridge: Bridge
    private var page: WebView? = null
    private var sleep: Job? = null
    private var left = 0L

    // The cutout at the top, the bar of the system at the bottom and the width of the
    // page, all in dp. Read by the page on another thread.
    @Volatile
    var edges = floatArrayOf(0f, 0f, 0f)
        private set

    // Is a match being played? The screen stays on, the bars are gone and an arrow
    // pulled to the edge is not the gesture that goes back.
    var match = false
        set(on) {
            field = on
            if (on) window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            else window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            bars()
            guard()
        }

    override fun onCreate(state: Bundle?) {
        super.onCreate(state)
        enableEdgeToEdge(SystemBarStyle.dark(Color.TRANSPARENT), SystemBarStyle.dark(Color.TRANSPARENT))
        window.attributes = window.attributes.apply {
            if (Build.VERSION.SDK_INT >= 30) layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
            else if (Build.VERSION.SDK_INT >= 28) layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
        }
        if (Build.VERSION.SDK_INT >= 29) window.isNavigationBarContrastEnforced = false
        volumeControlStream = AudioManager.STREAM_MUSIC
        turn(resources.configuration)
        if (BuildConfig.DEBUG) WebView.setWebContentsDebuggingEnabled(true)

        room = FrameLayout(this)
        logo = ImageView(this).apply {
            setImageResource(R.drawable.logo)
            setBackgroundColor(getColor(R.color.launch))
            scaleType = ImageView.ScaleType.CENTER
            importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
        }
        room.addView(logo, FrameLayout.LayoutParams(MATCH_PARENT, MATCH_PARENT))
        setContentView(room)
        ViewCompat.setOnApplyWindowInsetsListener(room) { _, all -> measure(all); WindowInsetsCompat.CONSUMED }
        room.addOnLayoutChangeListener { _, l, t, r, b, ol, ot, or, ob ->
            if (r - l != or - ol || b - t != ob - ot) { guard(); tellEdges() }
        }
        bars()

        bridge = Bridge(this, lifecycleScope, Saves(applicationContext))
        onBackPressedDispatcher.addCallback(this) { back() }
        open()
        old()
    }

    // A phone is held upright, as on the iPhone. A tablet and an open foldable turn.
    private fun turn(now: Configuration) {
        val way = if (now.smallestScreenWidthDp >= 600) ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED else ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
        if (requestedOrientation != way) requestedOrientation = way
    }

    override fun onConfigurationChanged(now: Configuration) {
        super.onConfigurationChanged(now)
        turn(now)
    }

    // --- The page.

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    private fun open() {
        val view = WebView(this)
        view.settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            mediaPlaybackRequiresUserGesture = false
            allowFileAccess = false
            allowContentAccess = false
            // The page is as wide as it says, so large letters can make it narrower.
            useWideViewPort = true
            loadWithOverviewMode = true
            setSupportZoom(false)
            // The size of the letters is chosen in the game, which starts from the phone's.
            textZoom = 100
        }
        view.setBackgroundColor(getColor(R.color.launch))
        view.overScrollMode = View.OVER_SCROLL_NEVER
        view.isVerticalScrollBarEnabled = false
        view.isHorizontalScrollBarEnabled = false
        // A long press belongs to the game, except in the field with the name.
        view.setOnLongClickListener { view.hitTestResult.type != WebView.HitTestResult.EDIT_TEXT_TYPE }
        view.isHapticFeedbackEnabled = false
        view.webViewClient = Files()
        view.addJavascriptInterface(bridge, "OneTouchPhone")
        bridge.page = view
        page = view
        room.addView(view, 0, FrameLayout.LayoutParams(MATCH_PARENT, MATCH_PARENT))
        logo.alpha = 1f
        logo.visibility = View.VISIBLE
        view.loadUrl(HOME)
    }

    // The game has drawn its first screen: the logo gives way.
    fun drawn() {
        logo.animate().alpha(0f).setDuration(160).withEndAction { logo.visibility = View.GONE }
    }

    private inner class Files : WebViewClient() {
        // The folder "game" of the app, with a type for every file. Nothing else exists.
        override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
            if (request.url.host != HOST) return null
            val name = request.url.path.orEmpty().trimStart('/')
            val type = types[name.substringAfterLast('.', "")]
            return try {
                if (type == null || ".." in name) throw IOException(name)
                val file = assets.open(if (name == "bridge.js") name else "game/$name")
                WebResourceResponse(type, if (type.startsWith("text/")) "utf-8" else null, 200, "OK", mapOf("Cache-Control" to if (type == "text/html") "no-store" else "max-age=86400"), file)
            } catch (_: IOException) {
                WebResourceResponse("text/plain", "utf-8", 404, "Not Found", emptyMap(), ByteArrayInputStream(ByteArray(0)))
            }
        }

        override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) = request.url.host != HOST

        override fun onPageFinished(view: WebView, url: String) {
            tellEdges()
            // A page that broke before its first screen must not hide behind the logo.
            drawn()
            if (BuildConfig.DEBUG) check(view)
        }

        // The phone took the memory of the page away. The game starts again and finds the
        // match where it was.
        override fun onRenderProcessGone(view: WebView, detail: RenderProcessGoneDetail): Boolean {
            Log.w("OneTouch", "page gone, crash: ${detail.didCrash()}")
            if (view !== page) return true
            room.removeView(view)
            view.destroy()
            match = false
            open()
            return true
        }
    }

    // --- The edges of the screen.

    private fun measure(all: WindowInsetsCompat) {
        val dp = resources.displayMetrics.density
        val cut = all.getInsets(WindowInsetsCompat.Type.displayCutout())
        val bar = all.getInsets(WindowInsetsCompat.Type.systemBars())
        val keys = all.getInsets(WindowInsetsCompat.Type.ime()).bottom
        // The keyboard makes the page shorter and the field with the name stays in sight.
        room.setPadding(maxOf(cut.left, bar.left), 0, maxOf(cut.right, bar.right), keys)
        edges = floatArrayOf(maxOf(cut.top, bar.top) / dp, if (keys > 0) 0f else maxOf(cut.bottom, bar.bottom) / dp, edges[2])
        tellEdges()
    }

    private fun tellEdges() {
        val width = room.width - room.paddingLeft - room.paddingRight
        if (width <= 0) return
        edges = floatArrayOf(edges[0], edges[1], width / resources.displayMetrics.density)
        page?.evaluateJavascript("window.otEdges71?.set(${edges.joinToString(",")})", null)
    }

    private fun bars() {
        val bars = WindowCompat.getInsetsController(window, window.decorView)
        bars.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        bars.hide(WindowInsetsCompat.Type.statusBars())
        if (match) bars.hide(WindowInsetsCompat.Type.navigationBars()) else bars.show(WindowInsetsCompat.Type.navigationBars())
    }

    // With the bars hidden Android lets the game keep the whole edge for itself.
    private fun guard() {
        if (Build.VERSION.SDK_INT >= 29)
            room.systemGestureExclusionRects = if (match) listOf(Rect(0, 0, room.width, room.height)) else emptyList()
    }

    override fun onWindowFocusChanged(on: Boolean) {
        super.onWindowFocusChanged(on)
        if (on) bars()
    }

    // --- Going back, away and home again.

    private fun back() {
        val view = page ?: return finish()
        // The time of the press, not of the answer: a busy page may answer late.
        val now = SystemClock.uptimeMillis()
        view.evaluateJavascript("window.otBack71?window.otBack71():'leave'") { said ->
            val word = org.json.JSONArray("[$said]").optString(0)
            when {
                word == "done" -> {}
                word == "leave" || now - left < 2500 -> {
                    left = 0
                    moveTaskToBack(true)
                }
                else -> {
                    left = now
                    Toast.makeText(this, word, Toast.LENGTH_SHORT).show()
                }
            }
        }
    }

    override fun onStart() {
        super.onStart()
        sleep?.cancel()
        page?.resumeTimers()
        page?.onResume()
        bridge.back()
    }

    // The page learns that it is hidden: it saves, sends the copy of the career and plans
    // the reminders. A moment later it stops, so a game in the pocket uses no battery.
    override fun onStop() {
        super.onStop()
        page?.onPause()
        sleep = lifecycleScope.launch {
            delay(20_000)
            page?.pauseTimers()
        }
    }

    override fun onDestroy() {
        bridge.page = null
        page?.let {
            room.removeView(it)
            it.destroy()
        }
        page = null
        warning?.dismiss()
        super.onDestroy()
    }

    // --- Permissions and an old WebView.

    private var asked: CompletableDeferred<Unit>? = null
    private val permit = registerForActivityResult(ActivityResultContracts.RequestPermission()) { asked?.complete(Unit) }

    suspend fun permission(name: String) {
        val answer = CompletableDeferred<Unit>()
        asked = answer
        permit.launch(name)
        answer.await()
    }

    private var warning: AlertDialog? = null

    // Android 8 makes the activity twice when a WebView starts, so the question waits for
    // an answer, not for the first start.
    private fun old() {
        val now = WebView.getCurrentWebViewPackage() ?: return
        val version = now.versionName?.substringBefore('.')?.toIntOrNull() ?: return
        if (version >= NEEDED || told) return
        warning = AlertDialog.Builder(this).setTitle(R.string.old_title).setMessage(R.string.old_text)
            .setPositiveButton(R.string.old_update) { _, _ ->
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=${now.packageName}")))
                } catch (_: ActivityNotFoundException) {
                }
                if (version < 100) finish()
            }
            // Below 100 the game does not start at all, so there is nothing to go on with.
            .apply { if (version >= 100) setNegativeButton(R.string.old_play) { _, _ -> told = true } else setCancelable(false) }
            .show()
    }

    // A test build runs a script left in its folder (android/emulator.sh) and writes down
    // what it returns.
    private fun check(view: WebView) {
        val script = File(filesDir, "check.js").takeIf { it.exists() }?.readText() ?: return
        view.evaluateJavascript("(async()=>{$script\n})().then(v=>OneTouchPhone.log('GAME_CHECK '+v),e=>OneTouchPhone.log('GAME_CHECK failed: '+e+' '+(e&&e.stack)))", null)
    }

    private companion object {
        // Google keeps this address free for pages that live inside an app.
        const val HOST = "appassets.androidplatform.net"
        const val HOME = "https://$HOST/index.html"

        // The styles of the game need color-mix() (111). Every Android from 8 up can have it.
        const val NEEDED = 111
        private var told = false
        val types = mapOf(
            "html" to "text/html", "js" to "text/javascript", "txt" to "text/plain", "svg" to "image/svg+xml",
            "webp" to "image/webp", "png" to "image/png", "woff2" to "font/woff2", "mp3" to "audio/mpeg", "pcm" to "application/octet-stream"
        )
    }
}
