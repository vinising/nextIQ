import type site from "../../content/site.json";
import type services from "../../content/services.json";
import type portfolio from "../../content/portfolio.json";

export type SiteData = typeof site;
export type ServicesData = typeof services;
export type PortfolioData = typeof portfolio;
export type PortfolioProject = PortfolioData["sections"][number]["projects"][number];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We listen to your lifestyle, preferences, and budget to understand the soul of your space.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Our designers create detailed layouts, 3D visualizations, and material palettes for your approval.",
  },
  {
    step: "03",
    title: "Approve",
    description:
      "Transparent costing and timelines — no surprises. You sign off before a single nail is driven.",
  },
  {
    step: "04",
    title: "Execute",
    description:
      "Skilled teams, rigorous quality checks, and on-site project management from start to finish.",
  },
  {
    step: "05",
    title: "Handover",
    description:
      "Snag-free delivery with a walkthrough, documentation, and everything ready to move in.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "Post-handover support because great spaces deserve lasting care.",
  },
];

export const whyChoose = [
  {
    title: "Single-Point Accountability",
    description:
      "Design and execution under one roof — one team, one promise, zero blame-shifting.",
  },
  {
    title: "Transparent Timelines",
    description:
      "Milestone-based schedules with regular updates so you always know where your project stands.",
  },
  {
    title: "Curated Materials",
    description:
      "Premium finishes sourced from trusted partners, selected for durability and timeless appeal.",
  },
  {
    title: "Skilled Execution",
    description:
      "Experienced craftsmen and site supervisors who treat every detail as non-negotiable.",
  },
  {
    title: "Design Excellence",
    description:
      "Spaces that are beautiful, functional, and uniquely yours — never cookie-cutter.",
  },
  {
    title: "Customer-First Culture",
    description:
      "Your satisfaction drives every decision, from the first sketch to the final handover.",
  },
];

export const partnerCategories = [
  "Premium Laminates & Veneers",
  "Modular Kitchen Systems",
  "Lighting & Electrical",
  "Flooring & Tiles",
  "Sanitary & Hardware",
  "Furniture & Upholstery",
];

export const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/#process", label: "Process" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];
