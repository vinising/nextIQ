import "server-only";

import type site from "../../content/site.json";
import type services from "../../content/services.json";
import type portfolio from "../../content/portfolio.json";
import type videos from "../../content/videos.json";
import type testimonials from "../../content/testimonials.json";
import type stats from "../../content/stats.json";
import { readContentFile } from "./content-store";

export type SiteData = typeof site;
export type ServicesData = typeof services;
export type PortfolioData = typeof portfolio;
export type VideosData = typeof videos;
export type TestimonialsData = typeof testimonials;
export type StatsData = typeof stats;

export async function getSite(): Promise<SiteData> {
  return readContentFile<SiteData>("site");
}

export async function getServices(): Promise<ServicesData> {
  return readContentFile<ServicesData>("services");
}

export async function getPortfolio(): Promise<PortfolioData> {
  return readContentFile<PortfolioData>("portfolio");
}

export async function getVideos(): Promise<VideosData> {
  return readContentFile<VideosData>("videos");
}

export async function getTestimonials(): Promise<TestimonialsData> {
  return readContentFile<TestimonialsData>("testimonials");
}

export async function getStats(): Promise<StatsData> {
  return readContentFile<StatsData>("stats");
}
