package in.cognizantap.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/**
 * Shows the live Cognizant website full-screen. Pages on the site stay inside the app;
 * phone, email, WhatsApp, maps and other sites open in their own apps.
 * The website calls window.CognizantApp.enquirySent(name) after a successful enquiry,
 * and links to app://staff open the staff sign-in screen.
 */
public class MainActivity extends Activity {
    static final String HOME = "https://cognizant-college.vercel.app/";
    static final String HOST = "cognizant-college.vercel.app";
    static final String OFFLINE = "file:///android_asset/offline.html";
    private static final int ASK_NOTIFY = 5;

    private WebView web;
    private String lastUrl = HOME;
    private String pendingStudent; // confirmation waiting for the notification permission

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xFF0B1530);
        getWindow().setNavigationBarColor(0xFF0B1530);
        Notify.channels(this);

        web = new WebView(this);
        web.setBackgroundColor(0xFFFFFFFF);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);          // menus, validation, enquiry form
        s.setDomStorageEnabled(true);          // remembers the chosen colour palette
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setAllowFileAccess(false);
        s.setUserAgentString(s.getUserAgentString() + " CognizantApp/1.1");

        web.setWebChromeClient(new WebChromeClient());
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return openOutside(req.getUrl());
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                if (url != null && url.startsWith("https://")) lastUrl = url;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame()) view.loadUrl(OFFLINE);
            }
        });
        web.addJavascriptInterface(new Bridge(), "CognizantApp");

        if (state != null && web.restoreState(state) != null) return;
        Uri link = getIntent().getData();
        web.loadUrl(link != null && HOST.equals(link.getHost()) ? link.toString() : HOME);
    }

    /** Methods the website (and the offline page) can call. */
    private class Bridge {
        @JavascriptInterface
        public void retry() {
            runOnUiThread(new Runnable() { @Override public void run() { web.loadUrl(lastUrl); } });
        }

        @JavascriptInterface
        public void enquirySent(final String studentName) {
            runOnUiThread(new Runnable() { @Override public void run() { confirm(studentName); } });
        }

        @JavascriptInterface
        public void openStaff() {
            runOnUiThread(new Runnable() { @Override public void run() { startActivity(new Intent(MainActivity.this, StaffActivity.class)); } });
        }
    }

    private void confirm(String studentName) {
        if (Notify.allowed(this)) { Notify.parentConfirmation(this, studentName); return; }
        if (Build.VERSION.SDK_INT >= 33) {
            pendingStudent = studentName;
            requestPermissions(new String[] { android.Manifest.permission.POST_NOTIFICATIONS }, ASK_NOTIFY);
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code == ASK_NOTIFY && results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED && pendingStudent != null) {
            Notify.parentConfirmation(this, pendingStudent);
        }
        pendingStudent = null;
    }

    /** true = handled outside the web page; false = load inside the app. */
    private boolean openOutside(Uri uri) {
        String scheme = uri.getScheme() == null ? "" : uri.getScheme();
        if ("app".equals(scheme) && "staff".equals(uri.getHost())) {
            startActivity(new Intent(this, StaffActivity.class));
            return true;
        }
        if (("https".equals(scheme) || "http".equals(scheme)) && HOST.equals(uri.getHost())) return false;
        if ("file".equals(scheme)) return false;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
        } catch (ActivityNotFoundException e) {
            // no app can open this link; stay on the current page
        }
        return true;
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack() && !OFFLINE.equals(web.getUrl())) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }
}
