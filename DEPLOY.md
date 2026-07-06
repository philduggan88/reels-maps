# Deployment

**LIVE** since 2026-07-06 at **https://philduggan88.github.io/reels-maps/**
(GitHub Pages, repo https://github.com/philduggan88/reels-maps — this folder
IS the git repo).

## On your phone

Open the URL in Safari → **Share → Add to Home Screen**. It installs with the
pin icon, launches full-screen like a native app, remembers your work between
launches, and works with the Mac completely off.

## Updating the app

1. Edit files here, and bump the `CACHE` name in `sw.js` (v1 → v2 → …) so
   installed phones pick up the new version.
2. Commit and push (token lives in `~/.config/gh/hosts.yml`, no credential
   helper, so):
   ```bash
   cd ~/tiktok-to-maps/mobile
   git add -A && git commit -m "…"
   TOKEN=$(sed -n 's/.*oauth_token: *//p' ~/.config/gh/hosts.yml | head -1)
   git -c http.extraHeader="Authorization: Basic $(printf 'x-access-token:%s' "$TOKEN" | base64)" push
   ```
3. Pages redeploys automatically in ~1 minute.

## Notes

- Nothing personal is in the repo — your links, places and results live only
  in the phone's browser storage.
