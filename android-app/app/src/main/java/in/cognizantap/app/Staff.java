package in.cognizantap.app;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Staff sign-in. A staff member signs in once with their Supabase account; the
 * staff-topic function checks they are listed in site_admins and returns the private
 * alert channel, which this phone then subscribes to. The password is never stored,
 * and the sign-in session is not kept: only the channel name is remembered.
 */
final class Staff {
    private static final String PREFS = "staff";
    private static final String KEY_TOPIC = "topic";
    private static final String KEY_EMAIL = "email";

    private Staff() {}

    static String dashboardUrl() {
        String host = BuildConfig.SUPABASE_URL.replace("https://", "");
        String ref = host.contains(".") ? host.substring(0, host.indexOf('.')) : host;
        return "https://supabase.com/dashboard/project/" + ref + "/editor";
    }

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }
    static String topic(Context c) { return prefs(c).getString(KEY_TOPIC, null); }
    static String email(Context c) { return prefs(c).getString(KEY_EMAIL, null); }
    static void save(Context c, String email, String topic) { prefs(c).edit().putString(KEY_EMAIL, email).putString(KEY_TOPIC, topic).apply(); }
    static void clear(Context c) { prefs(c).edit().clear().apply(); }

    /** Signs in and returns the alert channel name. Throws with a readable message on failure. Call off the UI thread. */
    static String signIn(String email, String password) throws Exception {
        JSONObject login = new JSONObject().put("email", email).put("password", password);
        JSONObject session = call("POST", "/auth/v1/token?grant_type=password", null, login.toString());
        String access = session.optString("access_token", "");
        if (access.isEmpty()) throw new Exception("Sign-in failed. Check the email and password.");
        JSONObject res = call("POST", "/functions/v1/staff-topic", access, "{}");
        String topic = res.optString("topic", "");
        if (topic.isEmpty()) throw new Exception("This account is not set up as college staff.");
        return topic;
    }

    private static JSONObject call(String method, String path, String bearer, String body) throws Exception {
        HttpURLConnection h = (HttpURLConnection) new URL(BuildConfig.SUPABASE_URL + path).openConnection();
        h.setRequestMethod(method);
        h.setConnectTimeout(15000);
        h.setReadTimeout(20000);
        h.setRequestProperty("apikey", BuildConfig.SUPABASE_ANON_KEY);
        h.setRequestProperty("Authorization", "Bearer " + (bearer != null ? bearer : BuildConfig.SUPABASE_ANON_KEY));
        h.setRequestProperty("Content-Type", "application/json");
        if (body != null) {
            h.setDoOutput(true);
            try (OutputStream o = h.getOutputStream()) { o.write(body.getBytes(StandardCharsets.UTF_8)); }
        }
        int code = h.getResponseCode();
        InputStream in = code < 400 ? h.getInputStream() : h.getErrorStream();
        String text = "";
        if (in != null) {
            ByteArrayOutputStream buf = new ByteArrayOutputStream();
            byte[] b = new byte[4096];
            for (int n; (n = in.read(b)) > 0; ) buf.write(b, 0, n);
            text = buf.toString("UTF-8");
        }
        h.disconnect();
        if (code == 400 || code == 401) {
            throw new Exception(path.startsWith("/auth") ? "Sign-in failed. Check the email and password." : "This account is not set up as college staff.");
        }
        if (code == 403) throw new Exception("This account is not set up as college staff.");
        if (code == 404) throw new Exception("Staff alerts are not switched on yet (the staff-topic function is missing).");
        if (code >= 400) throw new Exception("Could not reach the server (error " + code + "). Try again.");
        return text.isEmpty() ? new JSONObject() : new JSONObject(text);
    }
}
