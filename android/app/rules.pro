# The page calls these by name.
-keepclassmembers class pl.borioop.onetouch.Bridge { @android.webkit.JavascriptInterface <methods>; }
-keepattributes SourceFile,LineNumberTable
# The advert library keeps a small list of its own work in a database. Its old rules name
# these classes but not their constructors, and since AGP 9 that is not enough: without
# the lines below the game closes the moment it starts.
-keep class * extends androidx.room.RoomDatabase { <init>(); }
-keep class * extends androidx.work.InputMerger { <init>(); }
-keep class * extends androidx.work.ListenableWorker { <init>(...); }
-keep class * implements androidx.startup.Initializer { <init>(); }
