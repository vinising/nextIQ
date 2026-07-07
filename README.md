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

Edit JSON files in `content/`:![alt text](image.png)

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

## Deploy on Vercel

The site is hosted on [Vercel](https://vercel.com) with Git integration from [github.com/vinising/nextIQ](https://github.com/vinising/nextIQ). Pushes to `main` deploy to production; other branches get preview URLs.

### First-time setup

1. Import the repo at [vercel.com/new](https://vercel.com/new) (use your **personal** GitHub account).
2. Framework: **Next.js** (auto-detected).
3. Add environment variables (Production + Preview):
   - `ADMIN_SECRET` — password for `/admin`
4. Deploy, then enable **Blob** storage (Project → Storage → Blob). This adds `BLOB_READ_WRITE_TOKEN` automatically.
5. Seed existing content to Blob (one-time):

```bash
npx vercel login
npx vercel link
npx vercel env pull .env.local
npm run seed-blob
```

### Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `ADMIN_SECRET` | Production | Password for `/admin` |
| `BLOB_READ_WRITE_TOKEN` | Production | Persists admin JSON + media edits (auto-set when Blob is linked) |

Copy [`.env.example`](.env.example) to `.env.local` for local development. Without `BLOB_READ_WRITE_TOKEN`, admin writes to `content/` and `public/uploads/` on disk.

### Local Vercel CLI (optional)

```bash
npx vercel login
npx vercel link
npx vercel env pull .env.local
npx vercel --prod   # manual production deploy
```

## Brand

- **Tagline:** Transforming Spaces into Experiences
- **Brand line:** DESIGN | EXECUTE | ELEVATE
- **Theme:** Bright, happy, premium (not dark luxury)
