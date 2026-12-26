// The advert library is written with a newer Kotlin than the one inside the Android
// plugin, so the plugin gets a compiler that can read it.
buildscript {
    repositories {
        google()
        // Google's copy of Maven Central. The original turns machines of GitHub away at busy hours.
        maven("https://maven-central.storage-download.googleapis.com/maven2/")
        mavenCentral()
    }
    dependencies {
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.4.21")
    }
}

plugins {
    id("com.android.application") version "9.5.3" apply false
}
