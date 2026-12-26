pluginManagement {
    repositories {
        google()
        // Google's copy of Maven Central. The original turns machines of GitHub away at busy hours.
        maven("https://maven-central.storage-download.googleapis.com/maven2/")
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode = RepositoriesMode.FAIL_ON_PROJECT_REPOS
    repositories {
        google()
        // Google's copy of Maven Central. The original turns machines of GitHub away at busy hours.
        maven("https://maven-central.storage-download.googleapis.com/maven2/")
        mavenCentral()
    }
}
rootProject.name = "OneTouch"
include(":app")
