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
| `ors-pdf-sheet.webp` (694×902) | Genuine **ORS PDF export** — a real Quick Study Sheet page (Caro-Kann Defence — White), cropped 2026-12-04 from a frame of the genuine `ORS-pdf-film-1080p.mp4` (ffmpeg, t≈13 s) and encoded with cwebp. ORS's three real `ExportKind` PDF exports: Quick Study Sheet, Full Repertoire Booklet, Revision Workbook (A4 / US Letter) |
| `chess-replays-logo.png` (500×500) | **Genuine Chess Replays channel avatar** — the real @chessreplays101 YouTube channel logo (gold knight + wordmark). © Chess Replays / Whiteforge — own content |
| `cr-live-1.jpg` … `cr-live-6.jpg` (1280×720) | **Real recent video thumbnails** from the @chessreplays101 YouTube channel, fetched 2026-12-04. © Chess Replays / Whiteforge — own content. 1: Abdusattorov vs Woodward, London Chess Classic 2026 (youtu.be/4UUSeRfvql4) · 2: Gukesh vs Sindarov, World Championship 2026 G8 (youtu.be/S7UHB-NEOy4) · 3: Woodward vs Gawain Jones, London Chess Classic 2026 (youtu.be/XEXSCKPttH0) · 4: Sindarov vs Gukesh, World Championship 2026 G7 (youtu.be/8Y6XAhpPp9M) · 5: Woodward vs Michael Adams, London Chess Classic 2026 (youtu.be/Mx6YwjCcrow) · 6: Aronian vs Gawain Jones, London Chess Classic 2026 (youtu.be/AC-mhLPrKYo) |
| `chessshorts-home.webp` | Genuine **Chess Shorts** app screenshot |
| (`/assets/tgtimer-*.webp`) | Genuine **TG Timer** app screenshots |

### Unused (superseded, kept on disk only)
| File | Status |
|---|---|
| `cr-morphy.webp`, `cr-byrne.webp`, `cr-evergreen.webp` (1080×1440) | **Unused** since 2026-12-04. PGN-rendered frames of historical games (Morphy–Duke Karl/Isouard 1858, Byrne–Fischer 1956, Anderssen–Dufresne 1852) produced with the Chess Shorts pipeline — mockups, not real channel uploads; replaced everywhere by the genuine `cr-live-*.jpg` channel thumbnails |
| `cr-lesson-ruy.webp` (1600×900) | **Unused** — same mockup provenance as above |
| `cr1–4.webp`, `chess-replays-still.webp` | **Unused** — older mockup frames, no longer referenced by any page |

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
