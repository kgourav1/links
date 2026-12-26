# How to Customize & Deploy Your Bio Link Hub (2 Minutes, Free!)

This entire folder (`bio_link_hub/`) is **100% self-contained** — zero frameworks, zero build step, zero hosting cost.

## 1. How to Add More Songs / Shows / Links Later
Open **`site-config.js`** in any editor (VS Code / Notepad). **Never touch `index.html`.**

- **Add your other 5 Spotify songs:** Scroll to `music.songs` and copy one song block:
  ```js
  {
    title: "Kayar",
    mood: "Karma",
    spotifyTrackId: "PASTE_ID_AFTER_/track/_HERE",
    url: "https://open.spotify.com/track/PASTE_ID_AFTER_/track/_HERE",
  },
  ```
- **Add Apple Music / JioSaavn / Amazon Music:** Paste URLs inside `music.platforms` — buttons auto-appear once a URL is non-empty!
- **Announce an upcoming live show:** Change `upcomingShow.active` from `false` to `true`, update title/date/ticket URL.
- **Add newspaper / press links:** Add entries to `press.items` — the section auto-appears!
- **Add LinkedIn / X:** Uncomment lines in `socials`.

## 2. Deploy Free in 60 Seconds
**Option A — Netlify Drop (fastest):**
1. Go to `https://app.netlify.com/drop`
2. Drag-and-drop this whole `bio_link_hub` folder.
3. Done! Rename the site URL in Site Settings to e.g. `https://kumargourav.netlify.app`.

**Option B — GitHub Pages (cleanest for a developer!):**
1. Create a public repo named `links` (or `<your-username>.github.io`).
2. Upload `index.html`, `site-config.js`, and `avatar.png`.
3. Go to **Settings → Pages → Deploy from branch (`main` / root)**.
4. Your clean URL is ready (connect a custom domain like `kumargourav.in` anytime!).

## 3. Final Instagram Step
Paste your new live URL into **Instagram → Edit Profile → Links** *(replacing the raw YouTube playlist URL)* — and add it as the **Link Sticker on `Start Here` Slide 4**!
