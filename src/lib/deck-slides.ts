import { getSite } from "./content-server";

export interface DeckSlide {
  number: number;
  title: string;
  subtitle?: string;
  bullets?: string[];
  body?: string;
  cta?: string;
}

export async function getDeckSlides(): Promise<DeckSlide[]> {
  const site = await getSite();

  return [
  {
    number: 1,
    title: "NextIQ Interiors Pvt. Ltd.",
    subtitle: site.tagline,
    body: "Premium Interior Design & Turnkey Execution | Bengaluru\n\nDESIGN | EXECUTE | ELEVATE",
    cta: "Book a Free Design Consultation",
  },
  {
    number: 2,
    title: "About NextIQ Interiors",
    body: "Bengaluru-based interior design and turnkey execution firm. We combine creative design, meticulous planning, and professional on-site delivery under one accountable team.",
    bullets: [
      "Residential, commercial, and luxury projects",
      "End-to-end design + execution",
      "Transparent timelines and costing",
    ],
  },
  {
    number: 3,
    title: "Vision & Mission",
    bullets: [
      "Vision: Redefine how India experiences interior spaces — beautiful, functional, delivered with integrity",
      "Mission: End-to-end design and turnkey execution that exceeds expectations through creative excellence and transparency",
    ],
  },
  {
    number: 4,
    title: "Why Choose NextIQ Interiors",
    bullets: [
      "Single-point accountability — design + execution",
      "Transparent timelines and costing",
      "Curated premium materials",
      "Skilled execution teams",
      "Design excellence, never cookie-cutter",
      "Customer-first culture",
    ],
    cta: "Request a Free Consultation",
  },
  {
    number: 5,
    title: "Our Services",
    bullets: [
      "Residential: Apartments, Villas, Luxury Homes, Kitchens, Wardrobes",
      "Commercial: Offices, Retail, Workspaces",
      "Turnkey: Full execution, Consultancy, Project Management",
    ],
  },
  {
    number: 6,
    title: "Our Design Process",
    bullets: [
      "01 Discover — Understand your lifestyle and vision",
      "02 Design — Layouts, 3D visuals, material palettes",
      "03 Approve — Transparent costing before execution",
      "04 Execute — On-site teams and quality checks",
      "05 Handover — Snag-free delivery",
      "06 Support — Post-handover care",
    ],
  },
  {
    number: 7,
    title: "Residential Interior Portfolio",
    body: "[UPLOAD PROJECT PHOTO FOLDER HERE] — Living rooms, bedrooms, kitchens, dining areas",
    cta: "[INSERT GOOGLE DRIVE LINK HERE]",
  },
  {
    number: 8,
    title: "Living Room Showcase",
    body: "Sunlit, spacious living rooms designed for connection and calm. [Living Room Photos]",
  },
  {
    number: 9,
    title: "Bedroom Showcase",
    body: "Restful retreats with bespoke storage and refined finishes. [Bedroom Photos]",
  },
  {
    number: 10,
    title: "Modular Kitchen Showcase",
    body: "Functional, elegant kitchens tailored to how you live and cook. [Kitchen Photos]",
  },
  {
    number: 11,
    title: "Commercial & Office Portfolio",
    body: "Workspaces and retail environments that elevate brand and productivity. [Office & Commercial Photos]",
  },
  {
    number: 12,
    title: "Execution Excellence",
    bullets: [
      "Dedicated site supervisors",
      "Daily progress updates",
      "Multi-stage quality inspections",
      "Snag-free handover with documentation",
    ],
  },
  {
    number: 13,
    title: "Materials & Brand Partners",
    body: "Premium laminates, modular systems, lighting, flooring, sanitary ware, and furniture from trusted partners. [INSERT PARTNER LOGOS HERE]",
  },
  {
    number: 14,
    title: "Project Statistics",
    bullets: [
      "[PROJECTS COMPLETED]+ Projects Completed",
      "[HAPPY CLIENTS]+ Happy Clients",
      "[YEARS EXPERIENCE]+ Years of Excellence",
      "[SQ FT DELIVERED]+ Sq. Ft. Delivered",
    ],
  },
  {
    number: 15,
    title: "Before & After Transformations",
    body: "See the dramatic difference expert design and execution can make. [UPLOAD BEFORE/AFTER PHOTOS HERE]",
  },
  {
    number: 16,
    title: "Video Gallery",
    bullets: [
      "Video Walkthrough #1, #2, #3",
      "Client Testimonial Video #1, #2",
      "Site Progress Video",
      "Before & After Transformation Video",
    ],
    body: "[INSERT QR CODE HERE] | [INSERT GOOGLE DRIVE LINK HERE] | [INSERT YOUTUBE LINK HERE]",
  },
  {
    number: 17,
    title: "Client Testimonials",
    body: "[INSERT CLIENT TESTIMONIAL #1, #2, #3 HERE]",
  },
  {
    number: 18,
    title: "Leadership Team",
    bullets: [
      `Priyanka Bhuyan — Director — ${site.directors[0].phoneDisplay}`,
      `Shweta Singh — Director — ${site.directors[1].phoneDisplay}`,
    ],
    body: "[INSERT DIRECTOR BIOGRAPHY PLACEHOLDERS HERE]",
  },
  {
    number: 19,
    title: "Contact Information",
    bullets: [
      `${site.address.line1}, ${site.address.line2}`,
      `${site.address.city}, ${site.address.state}`,
      `Priyanka Bhuyan: ${site.directors[0].phoneDisplay}`,
      `Shweta Singh: ${site.directors[1].phoneDisplay}`,
    ],
    body: "[INSERT GOOGLE MAPS LINK] | [INSERT EMAIL] | [INSERT WEBSITE] | [INSERT SOCIAL MEDIA] | [INSERT QR CODE HERE]",
  },
  {
    number: 20,
    title: site.closingStatement,
    subtitle: "Thank You",
    cta: "Start Your Project Today — Book a Consultation",
  },
  ];
}
