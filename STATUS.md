# NOOLAM — asset status (10 Dec 2026)

## Done
- Hero, 6 moods, 6 look models (background removed), 36 look thumbnails, 7 silk cards, 16 rack pieces, 7 bridal, 8 lifestyle, 4 weave, store front, film poster, OG image, logo mark, favicon.
- All images resized and compressed for the web (1.3 GB down to about 13 MB). Cut-outs are `.webp`, photos are `.jpg`.
- The 36 look thumbnails were shifted by one position in the uploaded files, so they were re-mapped to the right look and piece.

## Added later
- `hero-loop.mp4` (1920x1080, 10 s, silent).
- `brand-film.mp4` (1280x720, 41 s, with sound).

- Reels 01 (Ponni Kanjivaram), 02 (Marina Morning), 03 (Kaali Banarasi) with posters. These are 360x640 clips, so they look soft in full screen.

## Still missing
| What | Where | Effect on site |
|---|---|---|
| 2 rack pieces: `antique-zari-brocade`, `silver-zari-tissue` | `assets/rack/` | Zari & Brocade filter is hidden. Uncomment the two lines in `js/data.js` after adding the photos. |
| Reels 04 (Pachai Pattu, green Kanjivaram, bride's chamber) and 05 (Galli Sindoor, vermilion georgette, old-city lane) + posters | `assets/reels/` | The Reels section stays hidden. Set `showReels: true` in `js/data.js` once both are added. |
| Optional: `hero-loop.mp4`, rack back views, real logo | | Not needed to launch. |

## Before going live
- Replace the sample WhatsApp number, phone, email, address in `js/data.js` (`store`).
- Replace sample product names and prices with real ones.
- Photos are AI-generated: keep the "AI-generated" note on the site.
