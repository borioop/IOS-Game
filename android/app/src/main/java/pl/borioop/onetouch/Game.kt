package pl.borioop.onetouch

import android.app.Application
import android.content.Context
import android.content.SharedPreferences
import com.google.android.gms.games.PlayGamesSdk

class Game : Application() {
    override fun onCreate() {
        super.onCreate()
        // Without the number of the project in Play Games the service stays silent.
        if (BuildConfig.GAMES.isNotEmpty()) PlayGamesSdk.initialize(this)
    }
}

// What belongs to this phone and never travels with a backup.
val Context.notes: SharedPreferences get() = getSharedPreferences("phone", Context.MODE_PRIVATE)
