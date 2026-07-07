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
    body: `Premium Interior Design & Turnkey Execution\n\nRegistered in ${site.registered?.state ?? "Odisha"}. Offices in Satya Vihar, Bhubaneswar and Bengaluru.\n\n${site.brandLine}`,
    cta: "Book a Free Design Consultation",
  },
  {
    number: 2,
    title: "About NextIQ Interiors",
    body: `Design and turnkey execution firm registered in ${site.registered?.state ?? "Odisha"}. We operate from our principal design office in Satya Vihar, Bhubaneswar and a secondary office in Bengaluru. We combine thoughtful design, meticulous planning, and professional on-site delivery under one accountable team.`,
    bullets: [
      "Design + turnkey execution under one roof",
      "Project delivery with transparent schedules and budgets",
      "Client-first process with premium finishes",
    ],
  },
  {
    number: 3,
    title: "Vision & Mission",
    bullets: [
      "Vision: Transform everyday spaces into elevated experiences.",
      "Mission: Deliver beautiful, functional interiors with integrity and clarity.",
    ],
  },
  {
    number: 4,
    title: "Why Choose NextIQ Interiors",
    bullets: [
      "Single-point accountability from design to handover",
      "Transparent costing and clear progress updates",
      "Curated finishes and premium material sourcing",
      "Dedicated site supervision and quality checks",
      "Customized interiors for modern Indian living",
    ],
    cta: "Request a Free Consultation",
  },
  {
    number: 5,
    title: "Our Services",
    bullets: [
      "Residential Interiors: apartments, villas, luxury homes",
      "Modular kitchens, wardrobes, storage solutions",
      "Commercial interiors: offices, retail, workspaces",
      "Turnkey delivery, interior consultancy, project management",
    ],
  },
  {
    number: 6,
    title: "Our Design Process",
    bullets: [
      "01 Discover — Listen to your lifestyle, goals and budget",
      "02 Design — Create layouts, materials, 3D visuals and finishes",
      "03 Approve — Share transparent costing and timeline",
      "04 Execute — Deliver with skilled teams and site supervision",
      "05 Handover — Provide quality checks and snag-free delivery",
      "06 Support — Offer post-handover care and follow-up",
    ],
  },
  {
    number: 7,
    title: "Residential Portfolio Overview",
    body: "A curated collection of modern homes and premium residences across Bengaluru and beyond. Our portfolio highlights living rooms, bedrooms, kitchens, dining spaces, and full turnkey interiors.",
  },
  {
    number: 8,
    title: "Living Room Designs",
    body: "Bright, open living rooms with warm beige tones, natural textures, curated furniture and bespoke lighting. Spaces designed for family time, entertaining, and everyday comfort.",
  },
  {
    number: 9,
    title: "Bedroom Interiors",
    body: "Restful retreats with intelligent storage, soft ambient lighting and refined finishes. Bedrooms that feel personal, calm and luxurious without being overdone.",
  },
  {
    number: 10,
    title: "Modular Kitchen Showcase",
    body: "Smart, elegant kitchens designed for efficiency and style. Modular cabinetry, premium countertops, mood lighting and ergonomic layouts tailored to modern living.",
  },
  {
    number: 11,
    title: "Commercial & Office Projects",
    body: "Workspaces and retail interiors created for productivity, brand identity and client appeal. Flexible layouts, polished finishes and functional design for modern businesses.",
  },
  {
    number: 12,
    title: "Execution Excellence",
    bullets: [
      "Dedicated site supervisors on every project",
      "Daily progress reports and communication",
      "Rigorous quality inspections at every milestone",
      "Snag-free handover with documentation and support",
    ],
  },
  {
    number: 13,
    title: "Materials & Partners",
    body: "We work with trusted suppliers for laminates, lighting, flooring, sanitary ware, fixtures and furniture. Every material is selected for durability, style and premium value.",
  },
  {
    number: 14,
    title: "Project Impact",
    bullets: [
      "29+ Projects completed",
      "40+ Happy clients",
      "5+ Years of experience",
      "120,000+ Sq. Ft. delivered",
    ],
  },
  {
    number: 15,
    title: "Before & After Transformations",
    body: "Our work transforms dated or underutilized spaces into polished, functional interiors. Every project is an opportunity to improve flow, light and livability.",
  },
  {
    number: 16,
    title: "Video & Visual Stories",
    bullets: [
      "Project walkthrough videos",
      "Client testimonial clips",
      "Site progress and execution highlights",
      "Before/after transformation stories",
    ],
    body: "Use QR codes, YouTube links and Drive folders to share immersive visuals and project stories.",
  },
  {
    number: 17,
    title: "Client Testimonials",
    bullets: [
      "“Beautiful design and smooth delivery — our living room feels brand new.” — Ananya, Kolkata",
      "“Professional, transparent and detail-driven on every step.” — Rohan, Bengaluru",
      "“The team understood our needs and delivered a home we love.” — Mitali, Bhubaneswar",
    ],
  },
  {
    number: 18,
    title: "Leadership Team",
    bullets: [
      `Priyanka Bhuyan — Director — ${site.directors[0].phoneDisplay}`,
      `Shweta Singh — Director — ${site.directors[1].phoneDisplay}`,
    ],
    body: "Priyanka and Shweta lead design, execution, and client engagement with warmth, professionalism and detail-driven service.",
  },
  {
    number: 19,
    title: "Contact & Next Steps",
    bullets: [
      `${site.address.line1}, ${site.address.line2}`,
      `${site.address.city}, ${site.address.state}`,
      `${site.address2.line1}, ${site.address2.line2}`,
      `${site.address2.city}, ${site.address2.state}`,
      `Call Priyanka: ${site.directors[0].phoneDisplay}`,
      `Call Shweta: ${site.directors[1].phoneDisplay}`,
    ],
    body: "Contact us to book your design consultation, review your project brief, and start your turnkey interior journey.",
  },
  {
    number: 20,
    title: site.closingStatement,
    subtitle: "Thank You",
    cta: "Let's design something extraordinary together.",
  },
  ];
}
