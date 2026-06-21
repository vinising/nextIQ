import "server-only";

import type site from "../../content/site.json";
import type services from "../../content/services.json";
import type portfolio from "../../content/portfolio.json";
import type videos from "../../content/videos.json";
import type testimonials from "../../content/testimonials.json";
import type stats from "../../content/stats.json";
import { readContentFile } from "./content-fs";

export type SiteData = typeof site;
export type ServicesData = typeof services;
export type PortfolioData = typeof portfolio;
export type VideosData = typeof videos;
export type TestimonialsData = typeof testimonials;
export type StatsData = typeof stats;

export function getSite(): SiteData {
  return readContentFile<SiteData>("site");
}

export function getServices(): ServicesData {
  return readContentFile<ServicesData>("services");
}

export function getPortfolio(): PortfolioData {
  return readContentFile<PortfolioData>("portfolio");
}

export function getVideos(): VideosData {
  return readContentFile<VideosData>("videos");
}

export function getTestimonials(): TestimonialsData {
  return readContentFile<TestimonialsData>("testimonials");
}

export function getStats(): StatsData {
  return readContentFile<StatsData>("stats");
}
