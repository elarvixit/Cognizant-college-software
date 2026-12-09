# Cognizant Android app

A full-screen view of the live website (`https://cognizant-college.vercel.app`) with:

- the Cognizant logo icon, an offline screen, and links to phone / maps / other sites opening in their own apps;
- a confirmation notification for parents after they send an enquiry;
- instant "New enquiry" alerts for signed-in college staff (setup: `../supabase/NOTIFICATIONS.md`).

## Build

Tools live in `%USERPROFILE%\android-build` (Java 17, Android SDK 34, Gradle 8.7). From Git Bash:

```bash
cd android-app
JAVA_HOME="$USERPROFILE/android-build/jdk" "$USERPROFILE/android-build/gradle/bin/gradle" assembleRelease
cp app/build/outputs/apk/release/app-release.apk Cognizant.apk
```

`local.properties` must point at the SDK: `sdk.dir=C:/Users/<you>/android-build/sdk`.

- **Firebase:** put `google-services.json` in `app/`. Without it the app still builds; the Staff sign-in screen then says alerts are not switched on.
- **Supabase:** the URL and public key are read from `../website/config.js` at build time.
- **Signing:** uses `%USERPROFILE%\android-build\keys\cognizant-release.jks` and `keystore-password.txt`. **Back these up.** Every update must be signed with the same key, or phones refuse to install it.
- **New version:** raise `versionCode` (and `versionName`) in `app/build.gradle` each time.
