# Wedding Invitation — React + Vite

## Run locally
```bash
npm install
npm run dev
```

## Customize
Edit `src/data/wedding.js` to change names, date, time, venue, Google Maps URL, message and image paths.

Put your own assets in `public/assets/` and keep the filenames in `wedding.js` in sync:
- `couple-cover.jpg` (optional future cover image)
- `groom.jpg`
- `bride.jpg`
- `rings.png`
- `slide-1.jpg`, `slide-2.jpg`, `slide-3.jpg`
- `gallery-1.jpg` through `gallery-6.jpg`
- `wedding-music.mp3`
- `venue-background.jpg` (optional)

The opening cover and slideshow are ready to use. Browsers require a user tap before audio can play, so the music button starts playback after interaction.

## Notes
- Replace placeholder names, date and venue before sharing.
- Update the Open Graph title/description in `index.html` for a custom WhatsApp preview. Social preview images usually require a publicly hosted absolute image URL and may take time to refresh.
- The date countdown uses the visitor's device clock and the local timezone encoded by the date string.
- The gallery opens each image in a new tab. For a full-screen lightbox, this can be upgraded later.
