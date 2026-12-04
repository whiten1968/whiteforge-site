# Homepage image library — sources, provenance & licences

All imagery is **genuine Whiteforge product/media material** or **authentic, provenance-verified
photography** from established libraries. No AI-generated chessboards/positions, no fabricated
interfaces, no video-frame blow-ups. Chess imagery is real photography or frames rendered from
valid games (PGN).

## Photography (authentic, traceable provenance)
| File | Subject | Source / provenance | Licence |
|---|---|---|---|
| `verge-watch.webp` (1200×1600) | 17th-century gilt verge watch, movement side with pierced balance cock — *not currently used on any page* | Wikimedia Commons — *Watch (48709445221).jpg*, **Auckland War Memorial Museum** collections. EXIF verified: **Canon EOS 5DS**, 100 mm macro, f/7.1, ISO 100, 2017-10-26. Cropped from the 8688×5792 original. | **CC BY 2.0** (no on-page attribution owed while unused; attribution would be required if it is used on any page) |
| `watch-movement-800.webp` (800×800) | Mechanical pocket-watch movement (Léon L. Gallet, 1879) | Wikimedia Commons — *Leon l gallet pocket watch movement 1879*, uploader **Time Maven** (en.wikipedia → Commons). Re-fetched 2026-12-03 at the full 800×800 original and re-optimised directly from the source JPEG (replaces the older 760 px derivative `watch-movement.webp`). | **Public domain** |
| `hero-chess.webp` | Wooden Staunton chess set (correct setup) — *not currently used on the homepage* | Wikimedia Commons — *Chess game Staunton No. 6*, by **Wilfredo Rodríguez (Wilfredor)**, shot on a **Nikon Z 7II** (EXIF) | **CC0** |

## Genuine Whiteforge material
| File | What |
|---|---|
| `ors-research.webp`, `ors-annotated.webp`, `ors-reading.webp`, `ors-desktop.webp` | Real **Opening Research Studio** screenshots (Mac), 1300–1600 px |
| `ors-study.webp` | Real **ORS on iPad** — the *Ruy Lopez — Complete Guide (C60–C99)* research volume |
| `cr-morphy.webp`, `cr-byrne.webp`, `cr-evergreen.webp` (1080×1440) | **Chess Replays** frames exported at native resolution from the genuine Chess Shorts video masters (1080×1920): Morphy–Duke Karl/Isouard 1858, Byrne–Fischer 1956, Anderssen–Dufresne 1852. Rendered 2026-12-03 with ffmpeg + cwebp, downscale-free crops |
| `cr-lesson-ruy.webp` (1600×900) | Frame from the genuine Chess Replays *Ruy Lopez* opening-lesson master (1920×1080) |
| `cr1–4.webp`, `chess-replays-still.webp` | Older, smaller Chess Replays frames — superseded on the homepage by the native-resolution exports above |
| `chessshorts-home.webp` | Genuine **Chess Shorts** app screenshot |
| (`/assets/tgtimer-*.webp`) | Genuine **TG Timer** app screenshots |

## Audio / video
| File | Music / source | Licence |
|---|---|---|
| `opening-research-studio-tour.mp4` | Background music is the Pixabay track **"Technology Trailer"** (ID 635597) by user **the_mountain** (`pixabay.com/users/the_mountain-3616498/`), `pixabay.com/music/main-title-technology-trailer-635597/`. Licence certificate on file at `~/Projects/Opening Research Studio/video/audio/the_mountain-LICENSE.txt` (downloaded 2026-11-26). | **Pixabay Content Licence** — commercial use permitted, **no attribution required** |

## Channel links (verified live, 2026-12-03)
- YouTube `https://www.youtube.com/@chessreplays101` (200) · Instagram `https://www.instagram.com/chessreplays/` (200) · TikTok `https://www.tiktok.com/@chessreplays101` (200). (The `@chessreplays` YouTube handle 404s and is **not** used.)

## Rebuild
Commons originals fetched via the Wikimedia API (EXIF checked through `imageinfo&iiprop=metadata`).
Frames: `ffmpeg -ss <t> -i <master> -frames:v 1` from `~/Projects/chess-shorts/output/`, cropped
losslessly and encoded with `cwebp -q 84–90`.
