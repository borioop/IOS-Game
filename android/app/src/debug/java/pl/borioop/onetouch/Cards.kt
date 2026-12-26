package pl.borioop.onetouch

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.util.Log
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

// All looks of the widget in one picture: files/cards.json → files/widget.png
class Cards : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        try {
            val list = JSONArray(File(context.filesDir, "cards.json").readText())
            val dp = minOf(context.resources.displayMetrics.density, 3f)
            // The sizes phones really give: two by two and four by two cells, and a flat one.
            val sizes = listOf(158 to 158, 338 to 158, 140 to 200, 300 to 118)
            val wide = sizes.sumOf { it.first + 12 } + 12
            val all = Bitmap.createBitmap((wide * dp).toInt(), (list.length() * 212 * dp).toInt(), Bitmap.Config.ARGB_8888)
            val on = Canvas(all)
            on.drawColor(Color.rgb(94, 112, 128))
            for (i in 0 until list.length()) {
                val card: JSONObject? = list.optJSONObject(i)
                var x = 12
                for ((w, h) in sizes) {
                    val one = CardPicture(context, card)
                    on.drawBitmap(one.draw(w, h), x * dp, (i * 212 + 6) * dp, null)
                    if (x == 12) Log.i("OneTouch", "GAME_WORDS " + one.words())
                    x += w + 12
                }
            }
            File(context.filesDir, "widget.png").outputStream().use { all.compress(Bitmap.CompressFormat.PNG, 100, it) }
            Log.i("OneTouch", "GAME_WIDGET ok")
        } catch (e: Exception) {
            Log.e("OneTouch", "GAME_WIDGET failed", e)
        }
    }
}
