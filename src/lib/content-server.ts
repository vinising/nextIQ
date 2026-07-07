import "server-only";

import fs from "fs";
import path from "path";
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
  const data = await readContentFile<VideosData>("videos");

  try {
    const publicDir = path.join(process.cwd(), "public");
    for (const v of (data as unknown as { videos: Array<Record<string, any>> }).videos ?? []) {
      const thumb = v.thumbnail;
      if (typeof thumb === "string" && thumb.startsWith("/uploads/")) {
        const filePath = path.join(publicDir, thumb.replace(/^\//, ""));
        try {
          const stat = fs.statSync(filePath);
          const mtime = Math.floor((stat.mtimeMs || stat.mtime.getTime()) || 0);
          // Append cache-busting query so overwritten files show immediately
          v.thumbnail = `${thumb}?v=${mtime}`;
        } catch {
          // file not found or inaccessible — leave original thumbnail
        }
      }
    }
  } catch {
    // ignore errors here — return content as-is
  }

  return data;
}

export async function getTestimonials(): Promise<TestimonialsData> {
  return readContentFile<TestimonialsData>("testimonials");
}

export async function getStats(): Promise<StatsData> {
  return readContentFile<StatsData>("stats");
}
