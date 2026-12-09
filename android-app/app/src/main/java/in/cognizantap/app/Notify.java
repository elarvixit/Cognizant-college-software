package in.cognizantap.app;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;

/** Builds the two kinds of notification the app shows. */
final class Notify {
    static final String CH_PARENT = "enquiry_confirm_popup"; // new id: importance cannot change on an existing channel
    static final String CH_STAFF = "staff_enquiries";

    private Notify() {}

    static boolean allowed(Context c) {
        return Build.VERSION.SDK_INT < 33
            || c.checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
    }

    static void channels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        nm.deleteNotificationChannel("enquiry_confirm"); // the 1.1 channel, which did not pop up
        NotificationChannel parent = new NotificationChannel(CH_PARENT, "Your enquiries", NotificationManager.IMPORTANCE_HIGH);
        parent.setDescription("Confirmation after you send an enquiry");
        NotificationChannel staff = new NotificationChannel(CH_STAFF, "New enquiries (staff)", NotificationManager.IMPORTANCE_HIGH);
        staff.setDescription("Alerts for college staff when someone sends an enquiry");
        nm.createNotificationChannel(parent);
        nm.createNotificationChannel(staff);
    }

    private static Notification.Builder builder(Context c, String channel) {
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, channel) : new Notification.Builder(c);
        // High priority + sound/vibration = shown as a pop-up (heads-up) on every Android version
        return b.setSmallIcon(R.drawable.ic_stat_enquiry).setColor(0xFFF59E0B).setAutoCancel(true)
            .setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL);
    }

    private static PendingIntent open(Context c, Intent i, int code) {
        return PendingIntent.getActivity(c, code, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    /** Parent's own confirmation, shown right after they send the form in the app. */
    static void parentConfirmation(Context c, String studentName) {
        if (!allowed(c)) return;
        channels(c);
        String who = studentName == null || studentName.trim().isEmpty() ? "" : " for " + studentName.trim();
        Intent home = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP);
        Notification n = builder(c, CH_PARENT)
            .setContentTitle("Enquiry received")
            .setContentText("We have received your enquiry" + who + ". We will call you back soon.")
            .setStyle(new Notification.BigTextStyle().bigText("We have received your enquiry" + who + ". Our team will call you back soon. For anything urgent, call 80966 51111."))
            .setContentIntent(open(c, home, 1))
            .build();
        c.getSystemService(NotificationManager.class).notify((int) (System.currentTimeMillis() % 100000), n);
    }

    /** Staff alert for a new enquiry. Tapping opens the enquiries table in Supabase; "Call" dials the parent. */
    static void staffAlert(Context c, String title, String body, String phone) {
        if (!allowed(c)) return;
        channels(c);
        Intent table = new Intent(Intent.ACTION_VIEW, Uri.parse(Staff.dashboardUrl()));
        Notification.Builder b = builder(c, CH_STAFF)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(new Notification.BigTextStyle().bigText(body))
            .setPriority(Notification.PRIORITY_HIGH)
            .setCategory(Notification.CATEGORY_MESSAGE)
            .setContentIntent(open(c, table, 2));
        if (phone != null && phone.matches("[0-9+ ]{6,20}")) {
            Intent dial = new Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + phone.replace(" ", "")));
            b.addAction(new Notification.Action.Builder(null, "Call " + phone, open(c, dial, 3)).build());
        }
        c.getSystemService(NotificationManager.class).notify((int) (System.currentTimeMillis() % 100000), b.build());
    }
}
