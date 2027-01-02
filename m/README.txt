MyAssets Mobile (PWA) - installs on Android and iOS, uses the SAME Google Drive vault as the web app.

FILES (upload the whole folder; keep the web app untouched)
  index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png, apple-touch-icon.png

1) Edit CFG0 at the start of the <script> in index.html: same CLIENT_ID / API_KEY / APP_ID as the web app.
2) Upload the folder next to the web app, e.g.  https://YOU.github.io/REPO/m/   (must be HTTPS).
   - Same site/origin as the web app => no change needed in Google Cloud (Authorized JavaScript origins and the API key referrers already cover it).
   - If you host on a different domain: add it to OAuth "Authorized JavaScript origins" and to the API key "Website restrictions" (also https://docs.google.com/*).
3) Install
   Android (Chrome): open the link -> menu -> "Install app" (or the 📲 button in the header).
   iPhone (Safari): open the link -> Share -> "Add to Home Screen".
4) First run: sign in with Google, enter your password, then Settings -> "This device" -> enable fingerprint / Face ID.

NOTES
 - Data is never cached on the phone; only the app shell is (so the screen opens offline, but data needs internet).
 - iOS keeps Safari and the home-screen app separate: sign in / enable biometrics again inside the installed app.
 - If Google sign-in does not complete inside the installed iPhone app, sign in once in Safari, then retry.
 - Updates: upload the new index.html; the app picks it up on next open (bump CACHE name in sw.js if it sticks).
