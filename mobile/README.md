# BorrowBoard for Android

The Android app is a [Capacitor](https://capacitorjs.com) shell around the deployed site,
**https://borrow-board.vercel.app**. BorrowBoard renders on the server (Server Actions, Supabase
session cookies, `proxy.ts`), so the pages can't be bundled into the APK: the app opens `/board`
(signed-out users go on to `/login`) and everything else comes from the live site.

- **Deploying the website updates the app.** Rebuild the APK only for native changes (icon, splash,
  config, Capacitor upgrades).
- Only `borrow-board.vercel.app` opens inside the app; other links open in the browser.
- If a page fails to load, `mobile/www/offline.html` shows. Offline, it reloads by itself once the site is reachable;
  if the site answered with an error (e.g. a removed item's 404), it offers a way back to the board.
- The Android back button goes back through pages, then exits.
- `MainActivity` keeps the page clear of the status bar, navigation bar and keyboard (Android 15+ is edge to edge).

| What | Where |
| --- | --- |
| App id | `io.github.hamizmuzaffer.borrowboard` (never change it after release) |
| Config | [`capacitor.config.ts`](../capacitor.config.ts) |
| Native project | [`android/`](../android) |
| Offline page | [`mobile/www/`](www) |
| Icon and splash sources | [`mobile/assets/`](assets) (launcher foreground is the vector `android/app/src/main/res/drawable/ic_launcher_foreground.xml`) |

## Build a release APK

Needs JDK 21 and the Android SDK (`ANDROID_HOME`); compile/target SDK 37, min SDK 26 (Android 8).

```bash
npx cap sync android
cd android
./gradlew assembleRelease        # Windows: gradlew.bat assembleRelease
# → android/app/build/outputs/apk/release/app-release.apk (signed, minified)
```

Before each release you hand out, bump `versionCode` (and `versionName`) in `android/app/build.gradle`:
Android won't install a lower `versionCode` over a higher one.

## Signing

Release builds are signed with the key in `android/keystore.properties` (gitignored, never commit it):

```properties
storeFile=C:/path/to/borrowboard-release.jks
storePassword=...
keyAlias=borrowboard
keyPassword=...
```

In CI, set `BORROWBOARD_KEYSTORE_FILE`, `BORROWBOARD_KEYSTORE_PASSWORD`, `BORROWBOARD_KEY_ALIAS` and
`BORROWBOARD_KEY_PASSWORD` instead. Without either, `assembleRelease` produces an unsigned APK.

**Keep the keystore and its passwords backed up.** Every update must be signed with the same key;
if it is lost, installed apps can't be updated and users must uninstall and reinstall.
