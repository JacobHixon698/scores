# Meldly

A score tracker for stage-by-stage card games. No build step, no dependencies, no accounts. Scores are saved in the browser on each device.

## Files
- `index.html`: the app
- `manifest.webmanifest`, `sw.js`: Add to Home Screen and offline use
- `icon.svg`, `icon-*.png`, `apple-touch-icon.png`: app icons

Keep them all at the same level.

## Deploy (Cloudflare Pages)
- Framework preset: None
- Build command: leave blank
- Build output directory: repo root

## Moving to a new address
Saved games belong to the web address they were made on. On the same address, Meldly picks up the old game by itself. On a new address, use Save Backup on the old site, then Restore a Backup on the new one.

## Renaming
Search for `Meldly` and `meldly` in `index.html`, `manifest.webmanifest`, and `sw.js`.

---
An independent score tracker. Not affiliated with any card game or publisher.
