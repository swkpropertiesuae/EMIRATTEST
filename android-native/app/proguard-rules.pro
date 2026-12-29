# Emirattest.com ProGuard / R8 Rules (Google Play Release)
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
-keep class com.emirattest.app.data.** { *; }
-dontwarn okhttp3.**
-dontwarn okio.**
-dontwarn javax.annotation.**
-dontwarn org.conscrypt.**
-dontwarn org.bouncycastle.**
-dontwarn org.openjsse.**
