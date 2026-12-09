package in.cognizantap.app;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;

/** Shows a "New enquiry" notification on staff phones. Messages are sent by the notify-enquiry function. */
public class AlertService extends FirebaseMessagingService {
    @Override
    public void onMessageReceived(RemoteMessage msg) {
        Map<String, String> d = msg.getData();
        if (!"enquiry".equals(d.get("type"))) return;
        if (Staff.topic(this) == null) return; // alerts were turned off on this phone
        Notify.staffAlert(this,
            d.containsKey("title") ? d.get("title") : "New enquiry",
            d.containsKey("body") ? d.get("body") : "Someone sent an enquiry.",
            d.get("phone"));
    }

    @Override
    public void onNewToken(String token) {
        // Topic subscriptions carry over to new tokens automatically; nothing to store.
    }
}
