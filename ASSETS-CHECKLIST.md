# NOOLAM — Assets checklist

Drop each file into the folder shown, **with exactly this name**. Until a file exists, the site shows a placeholder with the file name on it, so you can open `index.html` at any time and see what is still missing.

Keep extensions as listed (`.jpg` for photos, `.png` for transparent cut-outs, `.mp4` for video). Different names, more or fewer items: edit `js/data.js`.

## Tier 1 — needed for a credible launch (47 images)

| # | Folder / file | Count | Size (px) | Format | What it must look like |
|---|---|---|---|---|---|
| 1 | `assets/hero/hero-showroom.jpg` | 1 | 2400 × 1350 (16:9) | JPG, under 500 KB | Wide, grand showroom: silk-stacked shelves, mannequins in sarees. Subject on the **right**; lower-left kept fairly dark/quiet, because the headline sits there. No text in the image. |
| 2 | `assets/moods/` `wedding-edit.jpg` `kanchipuram-icons.jpg` `banarasi-heirlooms.jpg` `festive-radiance.jpg` `zari-signatures.jpg` `bridal-elan.jpg` | 6 | 1200 × 1800 (2:3 portrait) | JPG | Model in saree, 3/4 or full length. The top corners are cut by the temple-arch, so keep the head in the middle and leave some space above it. |
| 3 | `assets/looks/look-01.png` … `look-06.png` | 6 | 900 × 1600 (9:16) | **PNG, transparent background** | One model per file, full length head to feet, standing, facing camera. Feet touch the bottom edge. Same camera distance and framing in all six, so they line up in the carousel. |
| 4 | `assets/silks/silk-01.png` … `silk-07.png` | 7 | 800 × 1200 (2:3) | **PNG, transparent** | Model in a bold single-colour saree, full or 3/4 length, feet near the bottom edge. The card colour is set in `data.js`, so pick sarees that contrast with it (see the order below). |
| 5 | `assets/rack/<name>-front.png` (18 pieces, names below) | 18 | 900 × 1200 (3:4) | **PNG, transparent** | One saree or blouse draped over a **wooden hanger**. Same hanger design in every photo. Hook at top centre, touching the top edge. No floor shadow (the site adds it). |
| 6 | `assets/bridal/bridal-01.jpg` … `bridal-07.jpg` | 7 | 900 × 1200 (3:4) | JPG | Bride in a bridal saree. The top is cropped into an arch, so leave head room. |
| 7 | `assets/brand/favicon.png` | 1 | 512 × 512 | PNG | Lotus mark or "N" monogram, maroon and gold. |
| 8 | `assets/brand/og-image.jpg` | 1 | 1200 × 630 | JPG | Preview shown when the link is shared on WhatsApp or Instagram. |

### Pick a Silk: card order and colour
`silk-01` Temple Saffron (orange) · `silk-02` Magenta Shot Silk (purple) · `silk-03` Palace Check (red) · `silk-04` Bengal Garden (gold-yellow, cream saree) · `silk-05` Kanchi Rani (crimson, pink saree) · `silk-06` Benares Gold (yellow, gold saree) · `silk-07` Kosa Check (green)

### The Rack: file names (front view)
Silk sarees: `temple-gold-brocade` `royal-blue-zari` `ivory-butta` `magenta-rudraksha` `emerald-mango`
Half sarees: `rose-pavadai` `mustard-pattu-half` `teal-langa-voni`
Blouses: `maroon-zari-blouse` `bottle-green-blouse` `gold-tissue-blouse` `dusty-rose-blouse` `ink-blue-blouse`
Checked sarees: `marigold-kattam` `indigo-kattam` `rosewood-check`
Zari and brocade: `antique-zari-brocade` `silver-zari-tissue`
Example: `assets/rack/ivory-butta-front.png`

## Tier 2 — makes the site feel finished

| # | Folder / file | Count | Size (px) | Format | Notes |
|---|---|---|---|---|---|
| 9 | `assets/looks/items/look-01-saree.jpg` … `look-06-bangles.jpg` | 36 | 600 × 600 | JPG | 6 looks × 6 pieces. Names: `look-0N-saree`, `-blouse`, `-choker`, `-jhumkas`, `-ottiyanam`, `-bangles`. Product centred on a plain light background (#F1ECE4). |
| 10 | `assets/film/brand-film.mp4` | 1 | 1920 × 1080 (16:9) | MP4, H.264 + AAC, 20–40 s, under 12 MB | The brand film. Must work with sound, because the Sound on/off button controls it. |
| 11 | `assets/film/brand-film-poster.jpg` | 1 | 1920 × 1080 | JPG | A frame from the film. Shown while it loads. |
| 12 | `assets/muse/lifestyle-01.jpg` … `lifestyle-08.jpg` | 8 | 800 × 1000 (4:5) | JPG | Lifestyle shots of sarees in real places. They scroll in the two side columns. |
| 13 | `assets/reels/reel-01.mp4` … `reel-05.mp4` | 5 | 1080 × 1920 (9:16) | MP4, H.264 + AAC, 10–40 s, under 8 MB each | Vertical reels. The video length should match the duration in `data.js` (now 0:16, 0:31, 0:17, 0:15, 0:38). |
| 14 | `assets/reels/reel-01-poster.jpg` … `reel-05-poster.jpg` | 5 | 720 × 1280 | JPG | One frame from each reel. |
| 15 | `assets/weave/loom.jpg` `zari.jpg` `hands.jpg` `border.jpg` | 4 | 1200 × 900 (4:3) | JPG | Loom, zari thread, weavers' hands, temple border close-up. |
| 16 | `assets/store/store-front.jpg` | 1 | 1600 × 900 | JPG | The real shop front or interior. |

## Optional

| File | Size | Notes |
|---|---|---|
| `assets/rack/<name>-back.png` (18) | 900 × 1200 PNG, transparent | Back view, same framing as the front. If missing, the Back button shows the front. |
| `assets/hero/hero-loop.mp4` | 1920 × 1080 | 8–12 s silent loop, under 6 MB. It fades in over the hero photo. |
| `assets/brand/logo-white.svg` | any | Your real logo, white or gold, transparent. Without it the site uses a built-in lotus + NOOLAM wordmark. |

## Totals
- **Images:** 102 required (47 in Tier 1 + 55 in Tier 2), plus 18 optional back views
- **Videos:** 6 required (1 film + 5 reels), plus 1 optional hero loop
- Need fewer? Remove entries from `js/data.js` (for example 4 looks instead of 6). The layouts adapt.

## Text and details I also need from you (not files)
1. WhatsApp number for orders (with country code), phone, email, store address, opening hours, Instagram link, Google Maps link.
2. Real product names and prices for each look, silk card, rack piece and bridal saree. The current ones are sample data.
3. Reel titles, fabric, location and duration; brand copy if you want to change any.
4. Photo rights: confirm you own or have licensed every photo and video, and any model releases. AI-generated images are fine if you label them clearly.
5. Whether orders stay on WhatsApp (works now) or you want a payment gateway such as Razorpay later.

## Quick tips
- Remove backgrounds for the PNG cut-outs with remove.bg, Photoshop "Remove background", or Canva. Zoom in on hair and saree edges.
- Compress JPGs at about 80% quality (squoosh.app). Run PNGs through tinypng.com. The page loads faster, and that helps Google ranking.
- Export video with HandBrake or Premiere: H.264, "Fast Start" / web optimised ticked.
