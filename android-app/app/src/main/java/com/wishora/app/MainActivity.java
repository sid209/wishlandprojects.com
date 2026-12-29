package com.wishora.app;

import android.Manifest;
import android.accounts.AccountManager;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.LinearLayout;
import android.widget.Toast;

import androidx.annotation.NonNull;
import androidx.webkit.WebViewAssetLoader;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.common.AccountPicker;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.initialization.InitializationStatus;
import com.google.android.gms.ads.initialization.OnInitializationCompleteListener;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;

public class MainActivity extends Activity {

    private static final String START_URL = "https://appassets.androidplatform.net/assets/www/index.html";
    private static final int REQ_MIC = 101;
    private static final int REQ_FILE = 102;
    private static final int REQ_GOOGLE = 103;
    /* Google's official AdMob TEST banner id - always shows a labelled "Test Ad", never earns money.
       Replace with your real banner id (and the app id in AndroidManifest.xml) before publishing. */
    private static final String ADMOB_TEST_BANNER = "ca-app-pub-3940256099942544/6300978111";
    private static final String ADMOB_TEST_INTERSTITIAL = "ca-app-pub-3940256099942544/1033173712";

    private WebView webView;
    private AdView adView;
    private InterstitialAd interstitialAd;
    private WebViewAssetLoader assetLoader;
    private ValueCallback<Uri[]> fileCallback;
    private PermissionRequest pendingWebPermission;
    private String injectJs = "";
    private final ConcurrentHashMap<String, DownloadJob> jobs = new ConcurrentHashMap<>();

    /** Receives a blob (e.g. the exported wish video) from JS in base64 chunks and saves it. */
    private static class DownloadJob {
        String name; String mime; final ByteArrayOutputStream2 buf = new ByteArrayOutputStream2();
    }
    private static class ByteArrayOutputStream2 extends java.io.OutputStream {
        private final java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream();
        @Override public void write(int b) { out.write(b); }
        @Override public void write(@NonNull byte[] b, int off, int len) { out.write(b, off, len); }
        byte[] toByteArray() { return out.toByteArray(); }
    }

    private class Bridge {
        @JavascriptInterface
        public void downloadStart(String id, String name, String mime) {
            DownloadJob j = new DownloadJob();
            j.name = (name == null || name.trim().isEmpty()) ? "wishora-export" : name.replaceAll("[\\\\/:*?\"<>|]", "_");
            j.mime = (mime == null || mime.isEmpty()) ? "application/octet-stream" : mime;
            jobs.put(id, j);
        }
        @JavascriptInterface
        public void downloadChunk(String id, String b64) {
            DownloadJob j = jobs.get(id);
            if (j == null || b64 == null) return;
            try { j.buf.write(Base64.getDecoder().decode(b64)); } catch (Exception ignored) { }
        }
        @JavascriptInterface
        public void downloadEnd(final String id) {
            final DownloadJob j = jobs.remove(id);
            if (j == null) return;
            runOnUiThread(new Runnable() {
                @Override public void run() { saveDownload(j); }
            });
        }

        /** Called by js/core/ads.js instead of its demo full-screen overlay. */
        @JavascriptInterface
        public void showInterstitial() {
            runOnUiThread(new Runnable() {
                @Override public void run() { showInterstitialAd(); }
            });
        }

        /** Google sign-in: shows the phone's Google account picker; the answer goes back to js/screens/auth.js. */
        @JavascriptInterface
        public void googleSignIn() {
            runOnUiThread(new Runnable() {
                @Override public void run() {
                    try {
                        Intent intent = AccountPicker.newChooseAccountIntent(null, null, new String[]{"com.google"}, true, null, null, null, null);
                        startActivityForResult(intent, REQ_GOOGLE);
                    } catch (ActivityNotFoundException e) {
                        notifyGoogleResult(null, "unavailable");
                    }
                }
            });
        }
    }

    /** Hands the picked Google account (or an error) to the web page. */
    private void notifyGoogleResult(String email, String error) {
        if (webView == null) return;
        org.json.JSONObject o = new org.json.JSONObject();
        try {
            if (email != null) o.put("email", email);
            if (error != null) o.put("error", error);
        } catch (org.json.JSONException ignored) { }
        webView.evaluateJavascript("window.__wishoraGoogleResult && window.__wishoraGoogleResult(" + o + ")", null);
    }

    private void saveDownload(DownloadJob j) {
        String where;
        try {
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues cv = new ContentValues();
                cv.put(MediaStore.MediaColumns.DISPLAY_NAME, j.name);
                cv.put(MediaStore.MediaColumns.MIME_TYPE, j.mime);
                cv.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                if (uri == null) throw new IOException("insert failed");
                try (OutputStream os = getContentResolver().openOutputStream(uri)) {
                    os.write(j.buf.toByteArray());
                }
                where = "Downloads/" + j.name;
            } else {
                File dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
                File f = new File(dir, j.name);
                try (FileOutputStream os = new FileOutputStream(f)) {
                    os.write(j.buf.toByteArray());
                }
                where = f.getAbsolutePath();
            }
            Toast.makeText(this, "Saved: " + where, Toast.LENGTH_LONG).show();
        } catch (Exception e) {
            Toast.makeText(this, "Could not save file: " + e.getMessage(), Toast.LENGTH_LONG).show();
        }
    }

    private void loadInterstitial() {
        InterstitialAd.load(this, ADMOB_TEST_INTERSTITIAL, new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override public void onAdLoaded(@NonNull InterstitialAd ad) { interstitialAd = ad; }
            @Override public void onAdFailedToLoad(@NonNull LoadAdError err) { interstitialAd = null; }
        });
    }

    private void showInterstitialAd() {
        if (interstitialAd == null) { notifyInterstitialDone(); return; }   // nothing loaded: let the app continue
        interstitialAd.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override public void onAdDismissedFullScreenContent() { interstitialAd = null; loadInterstitial(); notifyInterstitialDone(); }
            @Override public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) { interstitialAd = null; loadInterstitial(); notifyInterstitialDone(); }
        });
        interstitialAd.show(this);
    }

    /** Tells js/core/ads.js that the ad is over so its flow can continue. */
    private void notifyInterstitialDone() {
        if (webView != null) webView.evaluateJavascript("window.__wishoraInterstitialDone && window.__wishoraInterstitialDone()", null);
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        webView = new WebView(this);
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);   // allows chrome://inspect on debug builds only
        }

        // WebView fills the screen; the AdMob banner sits below it (never overlapping the wish UI).
        LinearLayout rootLayout = new LinearLayout(this);
        rootLayout.setOrientation(LinearLayout.VERTICAL);
        rootLayout.setBackgroundColor(Color.parseColor("#FFD9E6"));
        rootLayout.addView(webView, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        adView = new AdView(this);
        adView.setAdUnitId(ADMOB_TEST_BANNER);
        adView.setAdSize(AdSize.BANNER);
        rootLayout.addView(adView, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT));
        setContentView(rootLayout);

        MobileAds.initialize(this, new OnInitializationCompleteListener() {
            @Override
            public void onInitializationComplete(@NonNull InitializationStatus initializationStatus) {
                adView.loadAd(new AdRequest.Builder().build());
                loadInterstitial();
            }
        });

        getWindow().setStatusBarColor(Color.parseColor("#FFD9E6"));
        findViewById(android.R.id.content).setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        enterFullscreen();

        readInjectJs();

        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportMultipleWindows(false);
        webView.setBackgroundColor(Color.parseColor("#FFD9E6"));
        webView.addJavascriptInterface(new Bridge(), "WishoraAndroid");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if ("appassets.androidplatform.net".equals(uri.getHost())) return false;
                return openExternally(uri);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                if (!injectJs.isEmpty()) view.evaluateJavascript(injectJs, null);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(new Runnable() {
                    @Override public void run() { handleWebPermission(request); }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                /* OPEN_DOCUMENT (not GET_CONTENT): on Android 13+ GET_CONTENT for images is
                   hijacked by the photo picker, which silently drops multi-select results
                   back into the WebView (files arrive empty). DocumentsUI handles them. */
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                String[] types = params.getAcceptTypes() != null ? params.getAcceptTypes() : new String[0];
                String primary = "*/*";
                List<String> mimes = new ArrayList<>();
                for (String t : types) {
                    if (t == null || t.isEmpty()) continue;
                    if (t.contains("/")) { mimes.add(t); if (primary.equals("*/*")) primary = t; }
                    else if (t.startsWith(".")) {
                        String ext = t.substring(1);
                        String m = android.webkit.MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext);
                        if (m != null && !mimes.contains(m)) mimes.add(m);
                    }
                }
                intent.setType(primary);
                if (!mimes.isEmpty()) intent.putExtra(Intent.EXTRA_MIME_TYPES, mimes.toArray(new String[0]));
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }
                try {
                    startActivityForResult(Intent.createChooser(intent, "Choose file"), REQ_FILE);
                } catch (Exception e) {
                    fileCallback = null;
                    Toast.makeText(MainActivity.this, "No app found to pick this file", Toast.LENGTH_SHORT).show();
                    return false;
                }
                return true;
            }
        });

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(START_URL);
        }

        // Android 13+ predictive back (enabled by default when targeting API 36):
        // route the back gesture through the same WebView history logic as onBackPressed().
        if (Build.VERSION.SDK_INT >= 33) registerBackCallback();
    }

    @android.annotation.TargetApi(33)
    private void registerBackCallback() {
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,
                new android.window.OnBackInvokedCallback() {
                    @Override public void onBackInvoked() { handleBack(); }
                });
    }

    /** Back: step back in the WebView history if possible, otherwise leave the app. */
    private void handleBack() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else finish();
    }

    private void readInjectJs() {
        try (java.io.InputStream is = getAssets().open("inject.js");
             java.io.ByteArrayOutputStream out = new java.io.ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = is.read(buf)) > 0) out.write(buf, 0, n);
            injectJs = out.toString("UTF-8");
        } catch (IOException ignored) { }
    }

    private boolean openExternally(Uri uri) {
        String scheme = uri.getScheme() == null ? "" : uri.getScheme();
        if (!scheme.equals("http") && !scheme.equals("https") && !scheme.equals("mailto")
                && !scheme.equals("tel") && !scheme.equals("sms") && !scheme.equals("intent")) {
            return false;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception e) {
            Toast.makeText(this, "No app can open this link", Toast.LENGTH_SHORT).show();
        }
        return true;
    }

    private void handleWebPermission(PermissionRequest request) {
        boolean needsMic = false;
        for (String r : request.getResources()) {
            if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(r)) needsMic = true;
        }
        if (!needsMic) { request.deny(); return; }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
            request.grant(request.getResources());
        } else {
            pendingWebPermission = request;
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, REQ_MIC);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, @NonNull String[] perms, @NonNull int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        if (code == REQ_MIC && pendingWebPermission != null) {
            if (results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED) {
                pendingWebPermission.grant(pendingWebPermission.getResources());
            } else {
                pendingWebPermission.deny();
                Toast.makeText(this, "Microphone permission is needed for voice messages", Toast.LENGTH_LONG).show();
            }
            pendingWebPermission = null;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == REQ_FILE && fileCallback != null) {
            fileCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data));
            fileCallback = null;
        } else if (requestCode == REQ_GOOGLE) {
            String email = (resultCode == RESULT_OK && data != null) ? data.getStringExtra(AccountManager.KEY_ACCOUNT_NAME) : null;
            if (email != null) notifyGoogleResult(email, null); else notifyGoogleResult(null, "cancelled");
        } else {
            super.onActivityResult(requestCode, resultCode, data);
        }
    }

    /** Full screen: hide the status + navigation bars; swipe from an edge shows them briefly (immersive sticky). */
    private void enterFullscreen() {
        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = window.getInsetsController();
            if (c != null) {
                c.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            window.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterFullscreen();   // re-hide after dialogs / keyboard / transient bars
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(@NonNull Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        if (adView != null) adView.destroy();
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}
