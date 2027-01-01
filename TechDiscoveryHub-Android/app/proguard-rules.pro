# Keep Room database entities and generated implementations
-keep class com.techdiscoveryhub.data.local.** { *; }

# Keep Kotlinx Serialization routes
-keepattributes *Annotation*, InnerClasses
-dontnote kotlinx.serialization.AnnotationsKt
-keepclassmembers class kotlinx.serialization.json.** {
    *** Companion;
}
-keepclasseswithmembers class com.techdiscoveryhub.ui.navigation.** {
    kotlinx.serialization.KSerializer serializer(...);
}
