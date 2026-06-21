export const CONTENT_FILES = [
  "site",
  "services",
  "portfolio",
  "videos",
  "testimonials",
  "stats",
] as const;

export type ContentFileName = (typeof CONTENT_FILES)[number];

export function isContentFileName(name: string): name is ContentFileName {
  return (CONTENT_FILES as readonly string[]).includes(name);
}
