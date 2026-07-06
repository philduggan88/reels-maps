# Putting the mobile app online (one-time, ~2 minutes)

Everything in this folder is static — HTML, icons, a manifest, a service
worker. It runs 100% in the phone's browser, so ANY static host works and
your Mac never needs to be on. Two easy options:

## Option A — GitHub Pages (recommended, free, permanent URL)

1. Go to https://github.com/new → name it e.g. `reels-maps` → **Public** → Create.
2. On the new repo page: *uploading an existing file* → drag in everything in
   this folder (`index.html`, `manifest.webmanifest`, `sw.js`, the three
   `icon-*.png`) → Commit.
3. Repo **Settings → Pages** → Source: *Deploy from a branch* → Branch:
   `main`, folder `/ (root)` → Save.
4. After ~1 minute the app is live at
   `https://<your-username>.github.io/reels-maps/`.

## Option B — Netlify Drop

Log in at https://app.netlify.com/drop and drag this whole `mobile/` folder
onto the page. Instant URL (you can rename it in Site settings).

## Then, on your phone

Open the URL in Safari → **Share → Add to Home Screen**. It installs with the
pin icon, launches full-screen like a native app, remembers your work between
launches, and works with the Mac completely off.

## Notes

- To update the app later, just re-upload the changed `index.html`
  (and bump the `CACHE` name in `sw.js` so phones pick it up).
- Nothing personal is in these files — your links, places and results live
  only in the phone's browser storage.
- If Claude Code is set up with a GitHub token later, it can do all of the
  above (and future updates) for you.
