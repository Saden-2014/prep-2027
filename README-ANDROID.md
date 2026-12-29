# DAHDOHY — Android app (Kotlin + Compose)

Native app for the same platform as the web site. Built from this branch.

## What is here
- `app/` — Kotlin + Jetpack Compose, Material 3, Navigation Compose.
- `app/src/main/assets/content.json` — the curriculum, exported from the web app's own
  source files (6 subjects, 65 lessons, 644 questions). No text is invented.
- Launch animation ported from the web launch: the bar traces a square around the dot,
  the dot bounces, DAHDOHY snaps in.
- Screens in this first build: launch, welcome (ساعدني / هعمل لوحدي), home with the six
  real subjects and their real lesson/question counts, and a subject screen listing its
  units and lessons.

## Build
Requires JDK 17 and the Android SDK (platform 34, build-tools 34.0.0).

```
echo "sdk.dir=/path/to/android-sdk" > local.properties
gradle :app:assembleDebug
```

The APK lands in `app/build/outputs/apk/debug/app-debug.apk`.

## Notes
- Package id `app.prep2027.dahdohy`, minSdk 26, targetSdk 34, Arabic default with English
  resources, RTL by system, light/dark following the system.
- No service-role key anywhere; the web app's publishable key is the only backend detail
  and it is not in this branch yet because accounts are not wired up in this build.
