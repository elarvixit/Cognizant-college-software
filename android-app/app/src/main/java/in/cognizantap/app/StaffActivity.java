package in.cognizantap.app;

import android.app.Activity;
import android.content.pm.PackageManager;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import com.google.firebase.messaging.FirebaseMessaging;

/** Lets college staff switch "new enquiry" alerts on or off for this phone. */
public class StaffActivity extends Activity {
    private LinearLayout box;
    private TextView status;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(0xFF0B1530);
        ScrollView scroll = new ScrollView(this);
        box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        int p = dp(24);
        box.setPadding(p, dp(32), p, p);
        scroll.addView(box);
        setContentView(scroll);
        render();
    }

    private void render() {
        box.removeAllViews();
        text("Staff sign-in", 26, true, 0xFF0B1530);
        String topic = Staff.topic(this);

        if (!BuildConfig.HAS_FIREBASE) {
            text("Staff alerts are not switched on in this version of the app yet. Ask the person who manages the app to finish the Firebase setup.", 16, false, 0xFF475569);
            back();
            return;
        }

        if (topic != null) {
            text("Alerts are ON for this phone.", 18, true, 0xFF15803D);
            text("You will get a notification every time someone sends an enquiry from the website or the app. Signed in as " + Staff.email(this) + ".", 16, false, 0xFF475569);
            status = text("", 15, false, 0xFF475569);
            Button off = button("Turn off alerts on this phone", false);
            off.setOnClickListener(v -> {
                off.setEnabled(false);
                FirebaseMessaging.getInstance().unsubscribeFromTopic(topic).addOnCompleteListener(t -> {
                    if (t.isSuccessful()) { Staff.clear(this); render(); }
                    else { off.setEnabled(true); status.setText("Could not turn off alerts. Check the internet connection and try again."); }
                });
            });
            back();
            return;
        }

        text("For college staff only. Sign in with your staff account to get a notification on this phone whenever someone sends an enquiry.", 16, false, 0xFF475569);
        EditText email = field("Email", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS);
        EditText pass = field("Password", InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD);
        status = text("", 15, false, 0xFFB91C1C);
        Button go = button("Sign in and turn on alerts", true);
        go.setOnClickListener(v -> {
            String e = email.getText().toString().trim(), pw = pass.getText().toString();
            if (e.isEmpty() || pw.isEmpty()) { status.setText("Enter your email and password."); return; }
            go.setEnabled(false);
            status.setTextColor(0xFF475569);
            status.setText("Signing in…");
            new Thread(() -> {
                try {
                    String t = Staff.signIn(e, pw);
                    runOnUiThread(() -> subscribe(e, t, go));
                } catch (Exception ex) {
                    runOnUiThread(() -> fail(ex.getMessage(), go));
                }
            }).start();
        });
        back();
    }

    private void subscribe(String email, String topic, Button go) {
        FirebaseMessaging.getInstance().subscribeToTopic(topic).addOnCompleteListener(t -> {
            if (!t.isSuccessful()) { fail("Could not turn on alerts. Check the internet connection and try again.", go); return; }
            Staff.save(this, email, topic);
            Notify.channels(this);
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[] { android.Manifest.permission.POST_NOTIFICATIONS }, 7);
            }
            render();
        });
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code == 7 && results.length > 0 && results[0] != PackageManager.PERMISSION_GRANTED && status != null) {
            status.setText("Notifications are blocked for this app. Turn them on in Settings > Apps > Cognizant > Notifications, or alerts will not show.");
        }
    }

    private void fail(String msg, Button go) {
        status.setTextColor(0xFFB91C1C);
        status.setText(msg);
        go.setEnabled(true);
    }

    private void back() {
        TextView b = text("← Back to the website", 16, true, 0xFFB45309);
        b.setPadding(0, dp(28), 0, dp(8));
        b.setOnClickListener(v -> finish());
    }

    private TextView text(String s, int sp, boolean bold, int color) {
        TextView t = new TextView(this);
        t.setText(s);
        t.setTextSize(TypedValue.COMPLEX_UNIT_SP, sp);
        t.setTextColor(color);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setPadding(0, 0, 0, dp(12));
        t.setLineSpacing(0, 1.2f);
        box.addView(t);
        return t;
    }

    private EditText field(String hint, int type) {
        EditText e = new EditText(this);
        e.setHint(hint);
        e.setInputType(type);
        e.setTextSize(TypedValue.COMPLEX_UNIT_SP, 17);
        e.setSingleLine(true);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.bottomMargin = dp(10);
        box.addView(e, lp);
        return e;
    }

    private Button button(String label, boolean primary) {
        Button b = new Button(this);
        b.setText(label);
        b.setAllCaps(false);
        b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 16);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setTextColor(primary ? 0xFF1A1205 : 0xFF0B1530);
        GradientDrawable bg = new GradientDrawable();
        bg.setCornerRadius(dp(28));
        bg.setColor(primary ? 0xFFF59E0B : 0xFFFFFFFF);
        if (!primary) bg.setStroke(dp(1), 0xFFCBD5E1);
        b.setBackground(bg);
        b.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, dp(52));
        lp.topMargin = dp(8);
        box.addView(b, lp);
        return b;
    }

    private int dp(int v) { return (int) (v * getResources().getDisplayMetrics().density); }
}
