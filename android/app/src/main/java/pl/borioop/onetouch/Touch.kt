package pl.borioop.onetouch

import android.content.Context
import android.media.AudioAttributes
import android.os.Build
import android.os.SystemClock
import android.os.VibrationAttributes
import android.os.VibrationEffect
import android.os.VibrationEffect.Composition
import android.os.Vibrator
import android.os.VibratorManager
import android.provider.Settings

// The answer of the phone to the ball. Good motors get the short, clean effects they
// were made for, older ones a pulse of a few thousandths of a second.
class Touch(private val context: Context) {
    private val motor: Vibrator? =
        if (Build.VERSION.SDK_INT >= 31) context.getSystemService(VibratorManager::class.java)?.defaultVibrator
        else context.getSystemService(Vibrator::class.java)
    private var last = 0L

    val works get() = motor?.hasVibrator() == true

    private fun effect(kind: String): VibrationEffect? {
        val motor = motor ?: return null
        fun rich(primitive: Int, power: Float) =
            if (Build.VERSION.SDK_INT >= 30 && motor.areAllPrimitivesSupported(primitive))
                VibrationEffect.startComposition().addPrimitive(primitive, power).compose() else null
        fun ready(id: Int) = if (Build.VERSION.SDK_INT >= 29) VibrationEffect.createPredefined(id) else null
        fun pulse(ms: Long, power: Int) =
            VibrationEffect.createOneShot(ms, if (motor.hasAmplitudeControl()) power else VibrationEffect.DEFAULT_AMPLITUDE)
        return when (kind) {
            "post", "bar" -> rich(Composition.PRIMITIVE_CLICK, 1f) ?: ready(VibrationEffect.EFFECT_HEAVY_CLICK) ?: pulse(24, 255)
            "kick", "glove" -> rich(Composition.PRIMITIVE_CLICK, .55f) ?: ready(VibrationEffect.EFFECT_CLICK) ?: pulse(12, 120)
            "net" -> (if (Build.VERSION.SDK_INT >= 31) rich(Composition.PRIMITIVE_THUD, .5f) else null)
                ?: ready(VibrationEffect.EFFECT_TICK) ?: pulse(18, 70)
            else -> null
        }
    }

    fun impact(kind: String) {
        val now = SystemClock.uptimeMillis()
        if (!works || now - last <= 90 || calm()) return
        val effect = effect(kind) ?: return
        last = now
        if (Build.VERSION.SDK_INT >= 33) motor?.vibrate(effect, VibrationAttributes.createForUsage(VibrationAttributes.USAGE_MEDIA))
        else @Suppress("DEPRECATION") motor?.vibrate(effect, AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_GAME).build())
    }

    // The player has turned the animations of the phone off.
    private fun calm() = Settings.Global.getFloat(context.contentResolver, Settings.Global.ANIMATOR_DURATION_SCALE, 1f) == 0f
}
