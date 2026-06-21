# NextIQ Interiors — Product Requirements Document

## Overview

World-class, client-conversion-focused company profile, portfolio, and marketing presence for **NextIQ Interiors Pvt. Ltd.** — interior design and turnkey execution in Bengaluru.

**Primary deliverable:** Marketing website (`/`) with sections mapping to 20-slide pitch deck.  
**Secondary:** Deck content in `prd/deck-content/` for Canva/PPT/PDF export.

## Company

| Field | Value |
|-------|-------|
| Name | NextIQ Interiors Pvt. Ltd. |
| Tagline (primary) | Transforming Spaces into Experiences |
| Brand line | DESIGN \| EXECUTE \| ELEVATE |
| Industry | Interior Design & Turnkey Interior Execution |
| Address | Unit 101, Oxford Towers, 139/88 HAL Old Airport Road, Kodihalli, Bengaluru, Karnataka |
| Directors | Priyanka Bhuyan (+91-8515837790), Shweta Singh (+91-8896565640) |

## Target audience

Homeowners, apartment/villa owners, corporate offices, retail, startups, builders, developers, architects, commercial property owners.

## Design theme

- Happy, bright, professional, modern, premium, trust-building
- **NOT** dark luxury
- Colors: white, warm beige, light wood, soft gold, sky blue, elegant grey, fresh green

## Services (16)

Residential Interiors, Luxury Home Interiors, Apartment Interiors, Villa Interiors, Modular Kitchens, Wardrobes, False Ceilings, Space Planning, Custom Furniture, Commercial Interiors, Office Interiors, Retail Interiors, Renovation Projects, Turnkey Interior Solutions, Interior Design Consultancy, Project Management.

## Site sections (slide mapping)

1. Hero (Cover) — 2. About — 3. Vision & Mission — 4. Why Choose Us — 5. Services — 6. Process — 7–11. Portfolio — 12. Execution — 13. Partners — 14. Stats — 15. Before/After — 16. Videos — 17. Testimonials — 18. Team — 19. Contact — 20. Thank You CTA

## Acceptance criteria (EARS)

| ID | Requirement |
|----|-------------|
| AC-01 | WHEN a prospect lands on `/` THEN hero shows company name, tagline, and primary CTA within viewport without scrolling |
| AC-02 | WHEN viewing `#about` through `#team` THEN each section maps to deck slides 2–18 with premium marketing copy |
| AC-03 | WHEN viewing portfolio sections THEN every project slot shows photo placeholder, metadata fields, and Google Drive link placeholder |
| AC-04 | WHEN viewing `#videos` THEN all 7 video slots expose thumbnail, description, QR, Drive, and YouTube placeholders |
| AC-05 | WHEN site renders on mobile THEN director phone numbers are tap-to-call AND WhatsApp links are available |
| AC-06 | WHEN `prefers-reduced-motion` is set THEN Framer Motion animations are disabled |
| AC-07 | WHEN exporting deck content THEN all 20 slides exist in `prd/deck-content/` with speaker notes and image prompts |
| AC-08 | WHEN visual theme is applied THEN no section uses dark full-bleed luxury styling |
| AC-09 | WHEN user visits `/deck` THEN print-ready 16:9 slide view is available for PDF export |
| AC-10 | WHEN user visits `/contact` THEN address, directors, map/social/email/website/QR placeholders are shown |

## Out of scope (v1)

CMS, auth, client portal, e-commerce, Hindi localization
