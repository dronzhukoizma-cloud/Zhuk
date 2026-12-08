package com.claude.laststation;

import android.app.Activity;
import android.content.SharedPreferences;
import android.webkit.JavascriptInterface;
import android.os.Bundle;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView web;

    // Резервна копія сейва поза WebView: localStorage на file:// інколи не встигає записатися на диск
    public static class Store {
        private final SharedPreferences sp;
        Store(SharedPreferences sp) { this.sp = sp; }
        @JavascriptInterface public void put(String k, String v) { sp.edit().putString(k, v).commit(); }
        @JavascriptInterface public String get(String k) { return sp.getString(k, null); }
        @JavascriptInterface public void del(String k) { sp.edit().remove(k).commit(); }
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(false);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        web.addJavascriptInterface(new Store(getSharedPreferences("laststation", MODE_PRIVATE)), "AndroidStore");
        web.setWebViewClient(new WebViewClient());
        web.setBackgroundColor(0xFF000000);
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.onAndroidBack ? window.onAndroidBack() : false", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (!"true".equals(v)) finish();
            }
        });
    }

    @Override
    protected void onPause() { web.evaluateJavascript("window.pauseGame&&pauseGame()", null); web.onPause(); super.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }
}
