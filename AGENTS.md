<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# NextIQ Interiors — Agent Constitution

## Project

Premium interior design & turnkey execution marketing website for **NextIQ Interiors Pvt. Ltd.** (Bengaluru).

## Stack

- Next.js App Router + TypeScript + Tailwind CSS v4
- Framer Motion (subtle scroll reveals; respect `prefers-reduced-motion`)
- Content driven by JSON in `content/` and specs in `prd/`

## Brand rules (non-negotiable)

- **Theme:** Happy, bright, professional, modern, premium — NOT dark luxury
- **Palette:** White `#FFFFFF`, beige `#F5F0E8`, wood `#C4A882`, gold `#C9A962`, sky `#A8D8EA`, grey `#6B7280`, green `#6B9E78`
- **Typography:** Cormorant Garamond (display) + DM Sans (body)
- **Logo:** `public/logo.jpeg`; gold accent on "IQ" in headings
- **Taglines:** Primary — "Transforming Spaces into Experiences"; Secondary — "DESIGN | EXECUTE | ELEVATE"

## Quality bar

- WCAG 2.2 AA contrast on all text
- Mobile-first; tap-to-call and WhatsApp on director phones
- Lighthouse performance target ≥ 90
- No section with >40% dark full-bleed background
- All portfolio/video slots use labeled placeholders until client assets provided

## Spec source of truth

- Product spec: `prd/nextiq-interiors.md`
- Deck content: `prd/deck-content/slide-*.md`
- Image prompts: `prd/image-prompts.md`
- Export guide: `prd/deck-export.md`

## Out of scope (v1)

CMS admin, auth, client portal, e-commerce, Hindi localization
