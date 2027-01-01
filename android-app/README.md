# Wishora Android (WebView wrapper)

Native Android shell around the Wishora web app (v7.41). The entire web app is
bundled in `app/src/main/assets/www/` and served inside a WebView through
`WebViewAssetLoader` at:

    https://appassets.androidplatform.net/assets/www/index.html

Using a proper https origin (instead of `file://`) keeps localStorage,
`crypto.subtle` (PIN hashing), clipboard and the Google Fonts working exactly
as they do on a hosted site.

## Build a debug APK

Requirements: JDK 17, Android SDK (platform 35 + build-tools). A cached
Gradle 8.9 distribution is used automatically if present, otherwise run
`gradlew assembleDebug` after generating the wrapper (`gradle wrapper --gradle-version 8.9`).

```powershell
cd android-app
& "$env:USERPROFILE\.gradle\wrapper\dists\gradle-8.9-bin\90cnw93cvbtalezasaz0blq0a\gradle-8.9\bin\gradle.bat" assembleDebug
```

Output: `app/build/outputs/apk/debug/app-debug.apk`

Install on a connected device: `adb install -r app\build\outputs\apk\debug\app-debug.apk`

## Build the release bundle for Google Play

```powershell
cd android-app
& "$env:USERPROFILE\.gradle\wrapper\dists\gradle-8.9-bin\90cnw93cvbtalezasaz0blq0a\gradle-8.9\bin\gradle.bat" bundleRelease
```

Output: `app/build/outputs/bundle/release/app-release.aab` (copy to repo root as
`Wishora-release.aab` for upload).

### 16 KB memory page size support

Google Play requires apps targeting Android 15+ to support 16 KB memory page
sizes. This project is compliant:

- AGP 8.7.3 (>= 8.5.1) sets `PAGE_ALIGNMENT_16K` in the bundle config.
- No native libraries are bundled (pure Java + WebView), so no ELF alignment
  concerns.

Verify after building with `bundletool dump config --bundle=Wishora-release.aab`
— look for `"alignment": "PAGE_ALIGNMENT_16K"`.

## What the wrapper adds

| Feature | How |
| --- | --- |
| App shell | `MainActivity` with a single portrait WebView, pink status bar |
| Asset serving | `androidx.webkit` `WebViewAssetLoader` (https appassets origin) |
| Photo / song picker | `onShowFileChooser` → `ACTION_OPEN_DOCUMENT` system picker (multi-select for photos). Do NOT switch back to `ACTION_GET_CONTENT`: on Android 13+ it opens the photo picker, which silently returns empty files for `multiple` inputs in the WebView |
| Voice messages | `RECORD_AUDIO` runtime permission + `onPermissionRequest` grant |
| Music / YouTube | JS + DOM storage + autoplay without gesture enabled |
| External links | wa.me / t.me / sms: / mailto: open in the user's apps, not the WebView |
| Back button | WebView history; exits only from the app's first page |
| **Download video** | `inject.js` intercepts `blob:` download links (the video exporter) and streams them to the native `WishoraAndroid` bridge → saved to `Downloads/` (MediaStore on Android 10+, app folder below) |

## Updating the web app

Re-copy the site, then rebuild:

```powershell
robocopy ..\wishora app\src\main\assets\www /E /MIR
```

## Notes / limits

- Wishes still live in the WebView's localStorage, so they exist only on this
  device and inside this app (same honest limit as the web version).
- The service worker registers but adds little on top of bundled assets; it is
  harmless (network-first, falls back to cache).
- `targetSdk 36`, `minSdk 24` (Android 7.0+), versionCode 4 (7.41), 16 KB page-size compliant.
