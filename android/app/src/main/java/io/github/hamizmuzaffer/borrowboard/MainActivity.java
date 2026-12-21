package io.github.hamizmuzaffer.borrowboard;

import android.os.Bundle;
import android.view.View;
import androidx.activity.EdgeToEdge;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);

        // Android 15+ draws apps edge to edge. The site only pads the bottom safe area, so keep the
        // WebView clear of the status bar, navigation bar, display cutout and keyboard here, and let
        // the ink background show behind the bars. (SystemBars.insetsHandling is "disable".)
        View root = (View) getBridge().getWebView().getParent();
        root.setBackgroundColor(ContextCompat.getColor(this, R.color.ink));
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, insets) -> {
            Insets bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime()
            );
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return WindowInsetsCompat.CONSUMED;
        });
    }
}
