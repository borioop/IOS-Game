package pl.borioop.onetouch

import android.content.Context
import android.util.AtomicFile
import java.io.File
import java.io.FileNotFoundException
import java.io.IOException
import java.util.concurrent.Callable
import java.util.concurrent.Executors
import java.util.concurrent.Future

// One file per key: a checkpoint of the match does not rewrite three careers. The game
// keeps its own copy of every career under the key with ".bak". AtomicFile uses that ending
// for itself and would take the copy away, so on the disk it ends with ".copy". The folder is
// the only thing the backup of Android takes (res/xml/backup.xml).
class Saves(context: Context) {
    private val folder = File(context.filesDir, "saves")

    // Reads and writes go one after another, in the order the game asked for them.
    private val line = Executors.newSingleThreadExecutor()

    // Has the last write reached the disk?
    @Volatile
    private var kept = true

    fun does(parts: List<String>): Future<String?> = line.submit(Callable { transfer(parts) })

    // The money of a pack is in the career that was sent here a moment ago.
    fun settled(): Boolean = line.submit(Callable { kept }).get()

    private fun transfer(parts: List<String>): String? {
        val key = parts[1]
        if (!name.matches(key)) throw IOException("key")
        val path = File(folder, if (key.endsWith(".bak")) key.dropLast(4) + ".copy" else key)
        val file = AtomicFile(path)
        when (parts[0]) {
            "read" -> return try {
                file.readFully().toString(Charsets.UTF_8)
            } catch (_: FileNotFoundException) {
                // Only a file that is not there is an empty place. Any other trouble is an error.
                if (path.exists()) throw IOException("read") else null
            }
            "write" -> {
                kept = false
                if (!folder.isDirectory && !folder.mkdirs()) throw IOException("folder")
                val out = file.startWrite()
                try {
                    out.write(parts[2].toByteArray(Charsets.UTF_8))
                    file.finishWrite(out)
                } catch (e: IOException) {
                    file.failWrite(out)
                    throw e
                }
                kept = true
            }
            "remove" -> file.delete()
            else -> throw IOException("order")
        }
        return null
    }

    private companion object {
        val name = Regex("[A-Za-z0-9][A-Za-z0-9._-]*")
    }
}
