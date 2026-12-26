package pl.borioop.onetouch

import android.Manifest
import android.app.AlarmManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Settings
import androidx.core.content.edit
import org.json.JSONArray
import org.json.JSONObject

// Reminders about the career, only after the player asks for them. They are kept by the
// phone itself: no server and no address of the device leaves it. The page writes at
// most three (nudge57.mjs) and every start of the game removes them all.
class Nudges(private val host: MainActivity) {
    private val desk = host.getSystemService(NotificationManager::class.java)
    private fun granted() = desk.areNotificationsEnabled()

    // ask: nobody has asked yet, on, off: refused in the settings of the phone. Up to
    // Android 12 the phone allows everyone; the game still asks the player first.
    fun state() = when {
        !host.notes.getBoolean("nudges.asked", false) -> "ask"
        granted() -> "on"
        else -> "off"
    }

    suspend fun allow(): String {
        if (Build.VERSION.SDK_INT >= 33 && host.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            host.permission(Manifest.permission.POST_NOTIFICATIONS)
        host.notes.edit { putBoolean("nudges.asked", true) }
        return state()
    }

    fun openSettings() {
        host.startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, host.packageName))
    }

    fun clear() {
        Reminder.plan(host, JSONArray())
        desk.cancelAll()
    }

    // Each one: title, body and the number of seconds from now.
    fun plan(list: JSONArray) {
        val now = System.currentTimeMillis()
        val plan = JSONArray()
        if (state() == "on") for (i in 0 until minOf(3, list.length())) {
            val one = list.getJSONObject(i)
            val after = one.optDouble("after", 0.0)
            if (after > 60) plan.put(JSONObject().put("title", one.getString("title")).put("body", one.getString("body")).put("at", now + (after * 1000).toLong()))
        }
        Reminder.plan(host, plan)
    }
}

// Wakes up at the hour of a reminder, and after a restart of the phone, which forgets
// all alarms.
class Reminder : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val plan = JSONArray(context.notes.getString(KEY, "[]"))
        val i = intent.getIntExtra("i", -1)
        if (i < 0) return set(context, plan)
        val one = plan.optJSONObject(i) ?: return
        val desk = context.getSystemService(NotificationManager::class.java)
        if (!desk.areNotificationsEnabled()) return
        desk.createNotificationChannel(NotificationChannel(CHANNEL, context.getString(R.string.reminders), NotificationManager.IMPORTANCE_DEFAULT))
        desk.notify(i, Notification.Builder(context, CHANNEL)
            .setSmallIcon(R.drawable.note)
            .setColor(context.getColor(R.color.launch))
            .setContentTitle(one.getString("title"))
            .setContentText(one.getString("body"))
            .setStyle(Notification.BigTextStyle().bigText(one.getString("body")))
            .setContentIntent(open(context))
            .setAutoCancel(true)
            .setCategory(Notification.CATEGORY_REMINDER)
            .build())
    }

    companion object {
        private const val KEY = "nudges.plan"
        private const val CHANNEL = "career"

        fun plan(context: Context, plan: JSONArray) {
            context.notes.edit { putString(KEY, plan.toString()) }
            set(context, plan)
        }

        private fun set(context: Context, plan: JSONArray) {
            val clock = context.getSystemService(AlarmManager::class.java)
            for (i in 0 until 3) {
                val alarm = PendingIntent.getBroadcast(context, i, Intent(context, Reminder::class.java).putExtra("i", i),
                    PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
                val at = plan.optJSONObject(i)?.getLong("at") ?: 0
                if (at > System.currentTimeMillis()) clock.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarm) else clock.cancel(alarm)
            }
        }

        // The same door as the icon of the game: a game that is open comes back as it was.
        fun open(context: Context): PendingIntent = PendingIntent.getActivity(context, 0,
            Intent(context, MainActivity::class.java).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_RESET_TASK_IF_NEEDED),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }
}
