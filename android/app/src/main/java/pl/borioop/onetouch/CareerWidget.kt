package pl.borioop.onetouch

import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.BitmapShader
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import android.os.Build
import android.os.Bundle
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import android.text.TextUtils
import android.widget.RemoteViews
import androidx.core.content.edit
import org.json.JSONObject
import java.util.Locale
import kotlin.math.ceil
import kotlin.math.min

// The widget of the Home Screen, the same as on the iPhone (ios/CareerCard.swift). The
// page writes one card (widget68.mjs) when the player leaves the game; every word on it
// is ready. A narrow widget shows the next match, a wide one the last match too.
open class CareerWidget : AppWidgetProvider() {
    override fun onUpdate(context: Context, desk: AppWidgetManager, ids: IntArray) {
        ids.forEach { draw(context, desk, it) }
    }

    override fun onAppWidgetOptionsChanged(context: Context, desk: AppWidgetManager, id: Int, options: Bundle) = draw(context, desk, id)

    companion object {
        private const val KEY = "card"

        // An empty text: there is no career, the widget goes back to its first picture.
        fun show(context: Context, card: String): Boolean {
            if (context.notes.getString(KEY, "") != card) context.notes.edit { putString(KEY, card) }
            refresh(context)
            return true
        }

        fun refresh(context: Context) {
            val desk = AppWidgetManager.getInstance(context) ?: return
            for (kind in listOf(CareerWidget::class.java, CareerWideWidget::class.java))
                for (id in desk.getAppWidgetIds(ComponentName(context, kind))) draw(context, desk, id)
        }

        private fun draw(context: Context, desk: AppWidgetManager, id: Int) {
            val card = context.notes.getString(KEY, "").orEmpty().takeIf { it.isNotEmpty() }?.let { runCatching { JSONObject(it) }.getOrNull() }
            val o = desk.getAppWidgetOptions(id)
            fun face(w: String, h: String): RemoteViews {
                val width = o.getInt(w).takeIf { it > 0 } ?: 160
                val height = o.getInt(h).takeIf { it > 0 } ?: 160
                return RemoteViews(context.packageName, R.layout.widget).apply {
                    setImageViewBitmap(R.id.card, CardPicture(context, card).draw(width, height))
                    setContentDescription(R.id.card, CardPicture(context, card).words())
                    setOnClickPendingIntent(R.id.card, Reminder.open(context))
                }
            }
            // The phone upright and on its side.
            val tall = face(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT)
            val flat = face(AppWidgetManager.OPTION_APPWIDGET_MAX_WIDTH, AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT)
            desk.updateAppWidget(id, RemoteViews(flat, tall))
        }
    }
}

class CareerWideWidget : CareerWidget()

class CardPicture(private val context: Context, private val card: JSONObject?) {
    private val display: Typeface = context.resources.getFont(R.font.one_touch)
    private val plain: Typeface = if (Build.VERSION.SDK_INT >= 28) Typeface.create(Typeface.DEFAULT, 600, false) else Typeface.DEFAULT_BOLD
    private val match = card?.optJSONObject("match")
    private val words = card?.optJSONObject("words")
    private val last = card?.optJSONObject("last")
    private val place = card?.optString("place").orEmpty()
    private val league = card?.optString("league").orEmpty()
    private val energy = card?.optInt("energy") ?: 0
    private lateinit var on: Canvas

    // For a player who listens to the screen.
    fun words(): String {
        if (card == null) return context.getString(R.string.empty_title)
        val teams = match?.optJSONArray("teams")?.let { t -> (0 until t.length()).joinToString(" – ") { t.getJSONObject(it).optString("name") } }
        return listOfNotNull(match?.optString("title") ?: words?.optString("next"), match?.optString("where"), teams, "${words?.optString("energy")} $energy%",
            last?.let { "${words?.optString("last")}: ${it.optString("score")}, ${it.optString("rival")}" }, place.ifEmpty { null }, league).joinToString(". ")
    }

    // The sizes below are the ones of the iPhone, 158 points high, and grow with the widget.
    fun draw(width: Int, height: Int): Bitmap {
        val dp = min(context.resources.displayMetrics.density, 3f)
        val picture = Bitmap.createBitmap(ceil(width * dp).toInt(), ceil(height * dp).toInt(), Bitmap.Config.ARGB_8888)
        on = Canvas(picture)
        on.scale(dp, dp)
        backdrop(width.toFloat(), height.toFloat())
        val wide = width >= 230
        val k = min(height / 158f, width / if (wide) 316f else 152f).coerceIn(.62f, 1.6f)
        on.scale(k, k)
        val w = width / k
        val h = height / k
        val room = RectF(15f, 14f, w - 15f, h - 14f)
        when {
            card == null -> empty(room)
            wide -> {
                val half = (room.width() - 33) / 2
                match(RectF(room.left, room.top, room.left + half, room.bottom))
                on.drawRect(room.left + half + 16, room.top, room.left + half + 17, room.bottom, Paint().apply { color = Color.argb(46, 255, 255, 255) })
                last(RectF(room.right - half, room.top, room.right, room.bottom))
            }
            else -> match(room)
        }
        return picture
    }

    // The night stadium behind the card, darker where the words are.
    private fun backdrop(w: Float, h: Float) {
        val r = context.resources.getDimension(R.dimen.widget_corner) / context.resources.displayMetrics.density
        val all = RectF(0f, 0f, w, h)
        val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        paint.color = INK
        on.drawRoundRect(all, r, r, paint)
        val photo = BitmapFactory.decodeResource(context.resources, R.drawable.stadium)
        val k = maxOf(w / photo.width, h / photo.height)
        paint.shader = BitmapShader(photo, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP).apply {
            setLocalMatrix(Matrix().apply { setScale(k, k); postTranslate((w - photo.width * k) / 2, (h - photo.height * k) / 2) })
        }
        paint.isFilterBitmap = true
        paint.alpha = 158
        on.drawRoundRect(all, r, r, paint)
        paint.alpha = 255
        paint.shader = LinearGradient(0f, 0f, 0f, h, intArrayOf(shade(SKY, .35f), shade(INK, .55f), shade(INK, .92f)), null, Shader.TileMode.CLAMP)
        on.drawRoundRect(all, r, r, paint)
    }

    // The next match: the host on the left, as everywhere in the game.
    private fun match(room: RectF) {
        var top = room.top
        top += text(big(match?.optString("title") ?: words?.optString("next")), room.left, top, room.width(), 17f, LIME, display)
        top += 1 + text(match?.optString("where") ?: league, room.left, top + 1, room.width(), 11f, SOFT, plain)
        val teams = match?.optJSONArray("teams")
        val foot = room.bottom - 15
        if (teams != null && teams.length() == 2) {
            val side = (room.width() - 6) / 2
            val names = (0..1).map { block(big(teams.getJSONObject(it).optString("name")), side, 13f, 2, if (teams.getJSONObject(it).optBoolean("mine")) LIME else Color.WHITE, Layout.Alignment.ALIGN_CENTER) }
            val crest = min(38f, foot - top - 11 - names.maxOf { it.height }).coerceAtLeast(20f)
            val from = top + (foot - top - crest - 3 - names.maxOf { it.height }) / 2
            for (i in 0..1) {
                val x = room.left + i * (side + 6)
                crest(teams.getJSONObject(i), x + side / 2 - crest * 32 / 72, from, crest)
                put(names[i], x, from + crest + 3)
            }
        }
        // Energy
        val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        val y = room.bottom - 8
        paint.color = LIME
        on.drawPath(Path().apply {
            for ((i, p) in listOf(6f to 0f, 1f to 6.2f, 4.2f to 6.2f, 3f to 11f, 8f to 4.6f, 4.9f to 4.6f).withIndex())
                if (i == 0) moveTo(room.left + p.first, y - 5.5f + p.second) else lineTo(room.left + p.first, y - 5.5f + p.second)
            close()
        }, paint)
        val number = paint(15f, Color.WHITE, display)
        val size = number.measureText("$energy%")
        on.drawText("$energy%", room.right - size, y + 5.2f, number)
        val bar = RectF(room.left + 13, y - 2.5f, room.right - size - 5, y + 2.5f)
        paint.color = Color.argb(51, 255, 255, 255)
        on.drawRoundRect(bar, 2.5f, 2.5f, paint)
        paint.color = if (energy < 40) ORANGE else LIME
        bar.right = bar.left + maxOf(5f, bar.width() * energy / 100)
        if (energy > 0) on.drawRoundRect(bar, 2.5f, 2.5f, paint)
    }

    // The last match and the place in the table.
    private fun last(room: RectF) {
        var top = room.top
        if (last != null) {
            top += text(big(words?.optString("last")), room.left, top, room.width(), 15f, ORANGE, display)
            top += text(last.optString("score"), room.left, top, room.width(), 34f, Color.WHITE, display)
            top += 3 + text(last.optString("rival"), room.left, top, room.width(), 12f, Color.WHITE, plain)
            put(block(last.optString("note"), room.width(), 11f, 2, LIME, face = plain), room.left, top)
        }
        val low = text(league, room.left, room.bottom - 14, room.width(), 11f, SOFT, plain)
        if (place.isNotEmpty()) text(big(place), room.left, room.bottom - 14 - 20 + (14 - low), room.width(), 19f, Color.WHITE, display)
    }

    // Before the first career.
    private fun empty(room: RectF) {
        val logo = BitmapFactory.decodeResource(context.resources, R.drawable.logo)
        val h = min(44f, room.height() * .36f)
        on.drawBitmap(logo, null, RectF(room.left, room.top, room.left + h * logo.width / logo.height, room.top + h), Paint(Paint.FILTER_BITMAP_FLAG))
        val low = text(context.getString(R.string.empty_text), room.left, room.bottom - 15, room.width(), 12f, LIME, plain)
        val title = block(big(context.getString(R.string.empty_title)), room.width(), 23f, 3, Color.WHITE)
        put(title, room.left, room.bottom - low - 4 - title.height)
    }

    // The same crest as in the game, drawn on the same grid of 64 by 72.
    private fun crest(team: JSONObject, x: Float, y: Float, height: Float) {
        on.save()
        on.translate(x, y)
        on.scale(height / 72, height / 72)
        val shield = Path().apply {
            moveTo(3f, 9f); lineTo(32f, 2f); lineTo(61f, 9f); lineTo(61f, 37f)
            quadTo(61f, 56f, 32f, 70f); quadTo(3f, 56f, 3f, 37f); close()
        }
        val stripe = Path().apply { moveTo(20f, 8f); lineTo(32f, 5f); lineTo(44f, 8f); lineTo(44f, 58f); lineTo(32f, 66f); lineTo(20f, 58f); close() }
        val paint = Paint(Paint.ANTI_ALIAS_FLAG)
        fun colour(key: String) = runCatching { Color.parseColor(team.optString(key)) }.getOrDefault(Color.rgb(40, 107, 229))
        paint.color = colour("base")
        on.drawPath(shield, paint)
        paint.color = colour("trim")
        on.drawPath(stripe, paint)
        paint.color = Color.WHITE
        paint.style = Paint.Style.STROKE
        paint.strokeWidth = 2f
        on.drawPath(shield, paint)
        paint.style = Paint.Style.FILL
        paint.color = Color.rgb(7, 20, 43)
        on.drawRect(2f, 23f, 62f, 46f, paint)
        val letters = paint(17f, Color.WHITE, plain).apply { textAlign = Paint.Align.CENTER }
        on.drawText(team.optString("short"), 32f, 40.5f, letters)
        on.restore()
    }

    private fun paint(size: Float, colour: Int, face: Typeface) = TextPaint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
        textSize = size
        color = colour
        typeface = face
    }

    // One line that shrinks a little before it is cut. Gives back its height.
    private fun text(words: String?, x: Float, top: Float, width: Float, size: Float, colour: Int, face: Typeface): Float {
        if (words.isNullOrEmpty()) return 0f
        val paint = paint(size, colour, face)
        while (paint.measureText(words) > width && paint.textSize > size * .7f) paint.textSize -= .5f
        val line = TextUtils.ellipsize(words, paint, width, TextUtils.TruncateAt.END).toString()
        on.drawText(line, x, top + size * .92f, paint)
        return size * 1.16f
    }

    private fun block(words: String, width: Float, size: Float, lines: Int, colour: Int, side: Layout.Alignment = Layout.Alignment.ALIGN_NORMAL, face: Typeface = display): StaticLayout {
        val paint = paint(size, colour, face)
        fun lay() = StaticLayout.Builder.obtain(words, 0, words.length, paint, ceil(width).toInt()).setAlignment(side).setIncludePad(false).setLineSpacing(0f, .94f)
        while (paint.textSize > size * .62f && (lay().build().lineCount > lines || words.split(' ').any { paint.measureText(it) > width })) paint.textSize -= .5f
        return lay().setMaxLines(lines).setEllipsize(TextUtils.TruncateAt.END).build()
    }

    private fun put(block: StaticLayout, x: Float, y: Float) {
        on.save()
        on.translate(x, y)
        block.draw(on)
        on.restore()
    }

    private fun big(words: String?) = words.orEmpty().uppercase(Locale.ROOT)
    private fun shade(colour: Int, part: Float) = Color.argb((part * 255).toInt(), Color.red(colour), Color.green(colour), Color.blue(colour))

    private companion object {
        val INK = Color.rgb(3, 8, 25)
        val SKY = Color.rgb(14, 42, 92)
        val LIME = Color.rgb(219, 255, 65)
        val ORANGE = Color.rgb(255, 98, 56)
        val SOFT = Color.rgb(199, 219, 245)
    }
}
