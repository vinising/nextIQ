# NextIQ Interiors — Deck Export Guide (Phase 2)

Export the pitch deck from approved content in `prd/deck-content/` and the live site.

## Source files

| Source | Use |
|--------|-----|
| `prd/deck-content/slide-01-cover.md` … `slide-20-thank-you.md` | Copy, speaker notes, layout notes |
| `prd/image-prompts.md` | AI image generation (Midjourney, DALL-E, Firefly, Canva AI) |
| `public/logo.jpeg` | Logo on every slide |
| `/deck` route | Browser print-to-PDF |

---

## Format specifications (all platforms)

| Setting | Value |
|---------|-------|
| Aspect ratio | 16:9 |
| Slide size | 1920 × 1080 px (or 13.333 × 7.5 in) |
| Margins | Minimum 48 px / 0.5 in |
| Title font | Cormorant Garamond or Playfair Display, 44–52 pt |
| Body font | DM Sans or Source Sans 3, 18–24 pt |
| Primary colors | White `#FFFFFF`, beige `#F5F0E8`, gold `#C9A962` |
| Logo placement | Top-left or bottom-right on every slide |
| Photo placeholders | Dashed gold border `#C9A962`, label text inside |
| CTAs | One primary CTA per slide maximum |

---

## Option 1 — PDF (recommended, fastest)

1. Run `npm run dev`
2. Open `http://localhost:3000/deck`
3. Browser → Print → Save as PDF
4. Settings: Landscape, margins None or Minimum, background graphics ON
5. Output: 20 slides, one section per page (print CSS in `/deck`)

---

## Option 2 — Canva

1. Create presentation → 16:9 → blank bright template (white/beige, not dark)
2. Upload `public/logo.jpeg` to Brand Kit
3. Set brand colors: gold `#C9A962`, beige `#F5F0E8`, sky `#A8D8EA`
4. For each slide 1–20, copy from matching `prd/deck-content/slide-NN-*.md`:
   - Headline & Copy section → slide text
   - Layout Recommendation → placement guide
   - Image Prompts → Canva AI / Magic Media
5. Replace `[INSERT ...]` placeholders with real photos, Drive links, QR codes
6. Export: PDF (print) or PPTX (editable)

---

## Option 3 — PowerPoint

1. New presentation → Widescreen 16:9
2. Design → Colors → Custom: gold, beige, white theme
3. Import slide content from `prd/deck-content/` (one slide per file)
4. Generate images using prompts from `prd/image-prompts.md`
5. Add logo to Slide Master (View → Slide Master)
6. Place QR codes: Insert → Pictures for generated QR PNGs
7. Export PDF for sharing; keep PPTX as master

**Automated alternative:** Adapt html2pptx pipeline (see cisco-ppt skill patterns) with NextIQ CSS theme — not included in v1.

---

## Option 4 — Figma Slides

1. Create Figma file → 1920×1080 frames × 20
2. Use figma-generate-design skill with design tokens from `src/app/globals.css`
3. Mirror `/deck` section order
4. Export via Figma → PDF or use Figma Slides presentation mode

---

## Media placeholder checklist

Before final export, replace in `content/` JSON files:

- [ ] Project photos in `portfolio.json`
- [ ] Before/after images
- [ ] 7 videos in `videos.json` (Drive + YouTube URLs)
- [ ] QR code images (generate from links)
- [ ] Director headshots and bios in `site.json`
- [ ] Stats in `stats.json`
- [ ] Testimonials in `testimonials.json`
- [ ] Partner logos on slide 13 / `#partners`

---

## QR code generation

When you have real URLs:

1. Use any QR generator (Canva, qr-code-generator.com, or `qrcode.react` in site)
2. Save PNG at 300×300 px minimum
3. Place on slides 1, 16, 19 and video cards

---

## Speaker notes

Each `prd/deck-content/slide-*.md` file includes a **Speaker Notes** section. In PowerPoint: View → Notes. In Canva: add notes in presenter view or separate doc.

---

## Quality gate before client delivery

- [ ] All 20 slides present
- [ ] Bright theme only (no dark luxury)
- [ ] Logo on every slide
- [ ] Contact details correct (Oxford Towers, both directors)
- [ ] No unresolved `[INSERT ...]` in client-facing copy (or clearly marked as TBD)
- [ ] Images match brand palette from `prd/image-prompts.md` style suffix
