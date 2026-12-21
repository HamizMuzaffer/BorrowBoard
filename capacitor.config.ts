import type { CapacitorConfig } from "@capacitor/cli";

// The Android app is a native shell around the deployed site: BorrowBoard renders on the
// server (Server Actions, Supabase session cookies, proxy.ts), so it can't be bundled as
// static files. Deploying the site updates the app; only native changes need a new APK.
const PRODUCTION_HOST = "borrow-board.vercel.app";

const config: CapacitorConfig = {
  appId: "io.github.hamizmuzaffer.borrowboard",
  appName: "BorrowBoard",
  // Only the offline page ships inside the APK.
  webDir: "mobile/www",
  server: {
    // Open on the board: proxy.ts sends signed-out users on to /login.
    url: `https://${PRODUCTION_HOST}/board`,
    // Keep the app inside the WebView only on our own host; every other link opens in the browser.
    allowNavigation: [PRODUCTION_HOST],
    errorPath: "offline.html",
  },
  android: {
    backgroundColor: "#0C2621",
    appendUserAgent: "BorrowBoardAndroid",
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1200,
      launchAutoHide: true,
      launchFadeOutDuration: 250,
      backgroundColor: "#0C2621",
      showSpinner: false,
    },
    // MainActivity pads the WebView clear of the status and navigation bars itself,
    // so the site needs no top safe-area CSS.
    SystemBars: { insetsHandling: "disable", style: "DARK" },
  },
};

export default config;
