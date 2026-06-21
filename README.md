# NextIQ Interiors — Marketing Website

Premium interior design & turnkey execution company profile for **NextIQ Interiors Pvt. Ltd.** (Bengaluru).

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project structure

| Path | Purpose |
|------|---------|
| `src/app/` | Next.js pages (home, contact, portfolio) |
| `src/components/sections/` | Marketing sections (maps to 20-slide deck) |
| `content/*.json` | Editable content & placeholders |
| `/admin` | Content admin UI (JSON + media uploads) |
| `prd/` | Product spec, image prompts, deck slide copy |
| `public/logo.jpeg` | Company logo |

## Updating content

Edit JSON files in `content/`:

- `site.json` — company info, directors, contact placeholders
- `portfolio.json` — project photo placeholders
- `videos.json` — video gallery with Drive/YouTube/QR placeholders
- `services.json`, `testimonials.json`, `stats.json`

Replace `[INSERT ... HERE]` placeholders with real data, photos, and links — or use **`/admin`** to edit all content JSON and upload files/folders from your computer.

### Content admin

Open [http://localhost:3000/admin](http://localhost:3000/admin) during development. You’ll see the **same single-page site** with a sticky **Edit mode** bar — click any placeholder field to edit in place, hover media areas to upload files/folders, then **Save all**.

## Pitch deck

Full slide-by-slide copy, speaker notes, and image prompts:

- `prd/deck-content/slide-01-cover.md` … `slide-20-thank-you.md`
- `prd/image-prompts.md` — AI image prompts for Midjourney, DALL-E, Canva AI, Firefly
- `prd/deck-export.md` — PDF / Canva / PowerPoint export instructions
- **`/deck`** — Print-ready 20-slide browser view (Print → Save as PDF)

Export to Canva/PPT/PDF using content from `prd/deck-content/`.

## Build

```bash
npm run build
npm start
```

## Brand

- **Tagline:** Transforming Spaces into Experiences
- **Brand line:** DESIGN | EXECUTE | ELEVATE
- **Theme:** Bright, happy, premium (not dark luxury)
