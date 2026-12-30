import java.util.Properties

plugins {
    id("com.android.application")
}

// The pages, pictures and sounds are the ones of the iPhone (ios/Web, made by
// build-app.mjs), so both phones always play the same game. Two things are added here:
// the bridge to the phone, which has to run before everything else, and the edges of
// the screen. WebView gives them to a page in some versions only, so they come from us.
abstract class GameFiles : DefaultTask() {
    @get:InputDirectory
    @get:PathSensitive(PathSensitivity.RELATIVE)
    abstract val web: DirectoryProperty

    @get:OutputDirectory
    abstract val out: DirectoryProperty

    @get:Inject
    abstract val files: FileSystemOperations

    @TaskAction
    fun make() {
        files.sync {
            from(web)
            into(out.dir("game"))
        }
        val edge = Regex("""env\(\s*safe-area-inset-(top|bottom)\s*(,[^()]*)?\)""")
        val head = """<style>:root{--sat:0px;--sab:0px}</style><script src="bridge.js"></script>"""
        for (name in listOf("index.html", "match.html")) {
            val file = out.file("game/$name").get().asFile
            val text = file.readText().replace(edge) { if (it.groupValues[1] == "top") "var(--sat)" else "var(--sab)" }
            check("env(safe-area" !in text) { "$name: an edge of the screen nobody sets" }
            val place = Regex("""<html[^>]*>""").find(text)?.range?.last ?: error("$name: no <html>")
            file.writeText(text.substring(0, place + 1) + head + text.substring(place + 1))
        }
    }
}

val codes = Properties().apply { rootProject.file("codes.properties").reader().use { load(it) } }
val real = providers.gradleProperty("adverts").orNull == "real"
fun code(name: String): String {
    val own = if (real && name.startsWith("admob.")) "real.$name" else name
    val value = codes.getProperty(own).orEmpty().trim()
    if (real && name.startsWith("admob.")) check(value.isNotEmpty()) { "codes.properties: $own is empty" }
    return value
}

android {
    namespace = "pl.borioop.onetouch"
    compileSdk = 37

    defaultConfig {
        applicationId = "pl.borioop.onetouch"
        // The page needs a WebView that is updated by the store. Android 8 still has one.
        minSdk = 26
        targetSdk = 36
        // The version for the testers has demo adverts. The one for everybody has our own and the next number,
        // because Google Play takes every number only once.
        versionCode = 9301 + (if (real) 1 else 0)
        versionName = "1.0.0"
        manifestPlaceholders["admob"] = code("admob.app")
        buildConfigField("String", "REWARD", "\"${code("admob.reward")}\"")
        buildConfigField("String", "BREAK", "\"${code("admob.break")}\"")
        buildConfigField("String", "GAMES", "\"${code("games.app")}\"")
        resValue("string", "games_app", code("games.app").ifEmpty { "0" })
    }

    buildFeatures {
        buildConfig = true
        resValues = true
    }

    // The languages of the game. The libraries of Google bring eighty more.
    androidResources {
        localeFilters += listOf("en", "pl", "es", "pt", "de", "fr", "it", "nl", "tr", "in")
    }

    // The key for uploads never enters the repository: gradle -Pkeystore=… -PkeystorePassword=…
    val key = providers.gradleProperty("keystore").orNull
    if (key != null) signingConfigs.create("upload") {
        storeFile = file(key)
        storePassword = providers.gradleProperty("keystorePassword").get()
        keyAlias = "upload"
        keyPassword = storePassword
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "rules.pro")
            signingConfig = signingConfigs.findByName("upload")
        }
        // The emulators play the test build, so unused code is cut out of it as well.
        debug {
            applicationIdSuffix = ".test"
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "rules.pro")
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    lint {
        warningsAsErrors = false
        abortOnError = true
    }
}

androidComponents {
    onVariants { variant ->
        val task = tasks.register<GameFiles>("gameFiles${variant.name.replaceFirstChar(Char::uppercase)}") {
            web = rootProject.layout.projectDirectory.dir("../ios/Web")
        }
        variant.sources.assets?.addGeneratedSourceDirectory(task, GameFiles::out)
    }
}

dependencies {
    implementation("androidx.activity:activity:1.13.1")
    // Google Play brings an old copy of this one, and that one breaks the question about notifications.
    implementation("androidx.fragment:fragment:1.8.9")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.10.2")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-play-services:1.10.2")
    implementation("com.android.billingclient:billing:9.2.1")
    implementation("com.google.android.gms:play-services-ads:25.6.0")
    implementation("com.google.android.gms:play-services-games-v2:22.1.0")
    implementation("com.google.android.ump:user-messaging-platform:4.0.0")
    implementation("com.google.android.play:review:2.0.2")
}
