package pl.borioop.onetouch

import android.app.Activity
import androidx.core.content.edit
import com.google.android.gms.ads.AdError
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.MobileAds
import com.google.android.gms.ads.RequestConfiguration
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import com.google.android.gms.ads.rewarded.RewardedAd
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback
import com.google.android.ump.ConsentInformation
import com.google.android.ump.ConsentRequestParameters
import com.google.android.ump.UserMessagingPlatform
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import kotlin.coroutines.resume
import kotlin.coroutines.suspendCoroutine

// Two adverts, as on the iPhone (ios/Rewards.swift). The rewarded one appears only after
// the player asks for it. The short one stands between two matches, once in five from
// the second season; the page keeps the count and One Touch Pro takes it away.
//
// The page waits for one word:
//   ready   the short advert is loaded
//   ask     this country wants a question about data first
//   earned  the advert was watched to the end, the network confirmed the reward
//   closed  the player left earlier or cancelled; the short advert has been shown
//   none    no advert, no internet or no consent to load one
class Rewards(private val host: Activity, private val scope: CoroutineScope) {
    private var reply: CompletableDeferred<String>? = null

    // Cancelling while an advert is still loading must stop it from appearing.
    private var ticket = 0
    private var started = false

    // The short advert is loaded while the player reads the report of a match, so the
    // way on never waits for the network. A loaded one is good for an hour.
    private var short: InterstitialAd? = null
    private var loaded = 0L
    private var loading = false
    private var asking = false

    private val info: ConsentInformation get() = UserMessagingPlatform.getConsentInformation(host)

    suspend fun handle(order: String): String = when (order) {
        "watch" -> if (reply != null) "closed" else wait { watch(it) }
        "prepare" -> prepare()
        "rest" -> if (reply != null) "none" else wait { rest() }
        "cancel" -> { finish("closed"); "" }
        "options" -> options()
        "privacy" -> { UserMessagingPlatform.showPrivacyOptionsForm(host) {}; "" }
        else -> "none"
    }

    private suspend fun wait(work: suspend (Int) -> Unit): String {
        val answer = CompletableDeferred<String>()
        reply = answer
        val mine = ++ticket
        scope.launch { work(mine) }
        return answer.await()
    }

    // One answer for one question, whatever the network says later.
    private fun finish(word: String) {
        ticket++
        reply?.complete(word)
        reply = null
    }

    private suspend fun watch(mine: Int) {
        val may = consent()
        if (mine != ticket) return
        if (!may) return finish("none")
        start()
        val advert = soon<RewardedAd?> { go ->
            RewardedAd.load(host, BuildConfig.REWARD, AdRequest.Builder().build(), object : RewardedAdLoadCallback() {
                override fun onAdLoaded(ad: RewardedAd) { go.complete(ad) }
                override fun onAdFailedToLoad(error: LoadAdError) { go.complete(null) }
            })
        }
        if (mine != ticket) return
        if (advert == null) return finish("none")
        advert.fullScreenContentCallback = end
        advert.show(host) { finish("earned") }
    }

    private suspend fun prepare(): String {
        if (short != null && System.currentTimeMillis() - loaded < 3_000_000) return "ready"
        if (loading) return "none"
        loading = true
        short = null
        try {
            update()
            asking = !info.canRequestAds() && info.consentStatus == ConsentInformation.ConsentStatus.REQUIRED
            if (!info.canRequestAds()) return if (asking) "ask" else "none"
            start()
            short = soon<InterstitialAd?> { go ->
                InterstitialAd.load(host, BuildConfig.BREAK, AdRequest.Builder().build(), object : InterstitialAdLoadCallback() {
                    override fun onAdLoaded(ad: InterstitialAd) { go.complete(ad) }
                    override fun onAdFailedToLoad(error: LoadAdError) { go.complete(null) }
                })
            }
            loaded = System.currentTimeMillis()
            return if (short == null) "none" else "ready"
        } finally {
            loading = false
        }
    }

    private suspend fun rest() {
        val advert = short
        if (advert != null) {
            short = null
            advert.fullScreenContentCallback = end
            return advert.show(host)
        }
        if (!asking) return finish("none")
        // The question alone. The advert comes after another match.
        asking = false
        host.notes.edit { putBoolean("adverts.used", true) }
        consent()
        finish("none")
    }

    private val end = object : FullScreenContentCallback() {
        // Silent after "earned": the answer has been given already.
        override fun onAdDismissedFullScreenContent() = finish("closed")
        override fun onAdFailedToShowFullScreenContent(error: AdError) = finish("none")
    }

    // The question about data in the countries that need one (EEA, UK, some US states).
    // Without an answer from the server the last known decision counts.
    private suspend fun consent(): Boolean {
        if (update()) suspendCoroutine { go -> UserMessagingPlatform.loadAndShowConsentFormIfRequired(host) { go.resume(Unit) } }
        return info.canRequestAds()
    }

    private suspend fun update(): Boolean = soon<Boolean>(12_000) { go ->
        info.requestConsentInfoUpdate(host, ConsentRequestParameters.Builder().build(), { go.complete(true) }, { go.complete(false) })
    } ?: false

    // An answer that never comes must not hold up the next question.
    private suspend fun <T> soon(limit: Long = 60_000, ask: (CompletableDeferred<T>) -> Unit): T? {
        val answer = CompletableDeferred<T>()
        ask(answer)
        return withTimeoutOrNull(limit) { answer.await() }
    }

    // No profile of the player: general adverts for every age, no tracking.
    private suspend fun start() {
        if (started) return
        started = true
        host.notes.edit { putBoolean("adverts.used", true) }
        withContext(Dispatchers.IO) {
            MobileAds.setRequestConfiguration(
                MobileAds.getRequestConfiguration().toBuilder()
                    .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G)
                    .setPublisherPrivacyPersonalizationState(RequestConfiguration.PublisherPrivacyPersonalizationState.DISABLED)
                    .build()
            )
            MobileAds.initialize(host)
            // No identifier of the player for the publisher either (the data safety form rests
            // on it). The library refuses this before it has started.
            MobileAds.putPublisherFirstPartyIdEnabled(false)
        }
    }

    // Settings must offer a way to change the answer where the law asks for it.
    // A player who has never watched an advert has not been asked anything yet.
    private suspend fun options(): String {
        if (!host.notes.getBoolean("adverts.used", false)) return ""
        update()
        return if (info.privacyOptionsRequirementStatus == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED) "required" else ""
    }
}
