# NextIQ Interiors — PRD Alignment & Validation Report

**Date:** 2026-06-21  
**Spec:** `prd/nextiq-interiors.md`  
**Build:** Next.js 16.2.9 static export

## Acceptance criteria coverage

| ID | Status | Evidence |
|----|--------|----------|
| AC-01 | Covered | `src/components/sections/Hero.tsx` — name, tagline, CTA in viewport |
| AC-02 | Covered | `src/app/(site)/page.tsx` — sections 2–18 in deck order |
| AC-03 | Covered | `content/portfolio.json` + `Portfolio.tsx` — metadata, photos, Drive, QR |
| AC-04 | Covered | `content/videos.json` (7 entries) + `VideoGallery.tsx` + `QRPlaceholder` |
| AC-05 | Covered | `tel:` links site-wide; WhatsApp on `contact/page.tsx` |
| AC-06 | Covered | `Hero.tsx` uses `useReducedMotion()` |
| AC-07 | Covered | `prd/deck-content/slide-01-cover.md` … `slide-20-thank-you.md` |
| AC-08 | Covered | Bright palette in `globals.css`; stats/thank-you use light gradients |
| AC-09 | Covered | `src/app/deck/page.tsx` + `prd/deck-export.md` |
| AC-10 | Covered | `src/app/(site)/contact/page.tsx` |

## Deliverables checklist

| Deliverable | Status | Location |
|-------------|--------|----------|
| Marketing website | Done | `/`, `/contact`, `/portfolio` |
| 20-slide deck content | Done | `prd/deck-content/` |
| Image prompt library | Done | `prd/image-prompts.md` |
| JSON content placeholders | Done | `content/*.json` |
| Deck export guide | Done | `prd/deck-export.md` |
| Print-ready deck view | Done | `/deck` |
| Constitution | Done | `AGENTS.md` |
| Mobile navigation | Done | `MobileNav.tsx` |
| Logo integration | Done | `public/logo.jpeg` |

## Manual QA (recommended before launch)

- [ ] Replace all `[INSERT ...]` placeholders in `content/`
- [ ] Add real project photos to portfolio cards
- [ ] Generate hero image from `prd/image-prompts.md`
- [ ] Fill stats in `content/stats.json`
- [ ] Run Lighthouse in Chrome DevTools (target ≥ 90)
- [ ] Test on iPhone/Android viewport
- [ ] Deploy: `npx vercel` or connect GitHub repo to Vercel

## Deploy

```bash
npm run build
npx vercel --prod   # requires Vercel CLI login
```

Preview locally: `npm run dev` → http://localhost:3000

## Known limitations (v1)

- Contact form is UI-only (no backend/email integration)
- QR codes render when real URLs replace placeholders in JSON
- Partner logos are text placeholders on `#partners`
